import { neon } from "@neondatabase/serverless";
import { Resend } from "resend";
import { createHash } from "node:crypto";
import { collections, friends } from "./catalog.js";

function database() {
  if (!process.env.DATABASE_URL) throw new Error("The stamp book database is not configured.");
  return neon(process.env.DATABASE_URL);
}

export async function readBook(userId, sql = database()) {
  const [discovered, settings] = await sql.transaction([
    sql`SELECT friend_id FROM cuycard_discoveries WHERE user_id = ${userId} ORDER BY discovered_at, friend_id`,
    sql`SELECT email_notifications FROM cuycard_book_settings WHERE user_id = ${userId}`
  ]);
  return {
    discoveries: discovered.map(row => row.friend_id),
    emailNotifications: settings[0]?.email_notifications ?? false
  };
}

export async function setNotifications(userId, enabled, sql = database()) {
  await sql.transaction([
    sql`SELECT pg_advisory_xact_lock(hashtext(${userId}))`,
    sql`INSERT INTO cuycard_book_settings (user_id, email_notifications)
        VALUES (${userId}, ${enabled})
        ON CONFLICT (user_id) DO UPDATE SET email_notifications = EXCLUDED.email_notifications`,
    sql`UPDATE cuycard_notifications SET state = 'skipped'
        WHERE user_id = ${userId} AND state = 'pending' AND ${!enabled}`
  ]);
}

export async function saveDiscoveries(userId, ids, verified, sql = database()) {
  const soundIds = collections[0].friends.map(friend => friend.id);
  const allIds = friends.map(friend => friend.id);
  await sql.transaction([
    sql`SELECT pg_advisory_xact_lock(hashtext(${userId}))`,
    sql`WITH added AS (
          INSERT INTO cuycard_discoveries (user_id, friend_id)
          SELECT ${userId}, id FROM unnest(${ids}::text[]) AS id
          ON CONFLICT DO NOTHING RETURNING friend_id
        )
        INSERT INTO cuycard_notifications (user_id, event_key, state)
        SELECT ${userId}, 'friend:' || friend_id,
          CASE WHEN COALESCE((SELECT email_notifications FROM cuycard_book_settings WHERE user_id = ${userId}), false) AND ${verified}
               THEN 'pending' ELSE 'skipped' END
        FROM added ON CONFLICT DO NOTHING`,
    ...collections.map(collection => {
      const members = collection.id === "sounds" ? soundIds : allIds;
      return sql`INSERT INTO cuycard_notifications (user_id, event_key, state)
        SELECT ${userId}, ${`collection:${collection.id}`},
          CASE WHEN COALESCE((SELECT email_notifications FROM cuycard_book_settings WHERE user_id = ${userId}), false) AND ${verified}
               THEN 'pending' ELSE 'skipped' END
        WHERE (SELECT COUNT(*) FROM cuycard_discoveries WHERE user_id = ${userId} AND friend_id = ANY(${members}::text[])) = ${members.length}
        ON CONFLICT DO NOTHING`;
    })
  ]);
}

export async function sendPendingNotifications(user, sql = database(), client = null, from = process.env.RESEND_FROM_EMAIL) {
  const pending = await sql`SELECT event_key FROM cuycard_notifications WHERE user_id = ${user.id} AND state = 'pending' ORDER BY created_at, event_key`;
  if (!pending.length) return null;
  if (!user.emailVerified || !user.email) return "Verify your email address to receive notifications.";
  if ((!client && !process.env.RESEND_API_KEY) || !from) {
    console.error("Resend notification settings are missing.");
    return "Your cards are saved, but email notifications are not configured yet.";
  }
  const resend = client || new Resend(process.env.RESEND_API_KEY);
  for (const [index, item] of pending.entries()) {
    const [kind, id] = item.event_key.split(":");
    const subject = kind === "friend"
      ? `You discovered ${friends.find(friend => friend.id === id)?.name || "a friend"}!`
      : `You completed ${collections.find(collection => collection.id === id)?.name || "a collection"}!`;
    const key = createHash("sha256").update(`${user.id}:${item.event_key}`).digest("hex");
    if (index > 0) await new Promise(resolve => setTimeout(resolve, 600));
    const { error } = await resend.emails.send({
      from,
      to: [user.email],
      subject,
      text: `${subject}\n\nVisit https://cuycard.com/ to see your stamp book.`
    }, { idempotencyKey: `cuycard/${key}` });
    if (error) {
      console.error("Cuycard notification failed:", error.name);
      return "Your cards are saved, but an email couldn't be sent. We'll retry when you open your book.";
    }
    await sql`UPDATE cuycard_notifications SET state = 'sent' WHERE user_id = ${user.id} AND event_key = ${item.event_key} AND state = 'pending'`;
  }
  return null;
}
