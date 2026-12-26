import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { readBook, saveDiscoveries, sendPendingNotifications, setNotifications } from "../lib/book.js";
import { collections, friends } from "../lib/catalog.js";

async function setup() {
  const db = new PGlite();
  await db.exec(await readFile(new URL("../db/schema.sql", import.meta.url), "utf8"));
  const sql = (strings, ...values) => {
    const text = strings.reduce((result, part, index) => result + (index ? `$${index}` : "") + part, "");
    return { text, values, then: (resolve, reject) => db.query(text, values).then(result => result.rows).then(resolve, reject) };
  };
  sql.transaction = queries => db.transaction(async tx => {
    const results = [];
    for (const query of queries) results.push((await tx.query(query.text, query.values)).rows);
    return results;
  });

  return { db, sql };
}

test("saves discoveries per user and queues each new stamp and completed collection once", async () => {
  const { db, sql } = await setup();
  try {
    await setNotifications("one", true, sql);
    await saveDiscoveries("one", ["biscuit", "mochi", "pepper", "pickle"], true, sql);
    await saveDiscoveries("one", ["biscuit"], true, sql);
    assert.deepEqual(new Set((await readBook("one", sql)).discoveries), new Set(["biscuit", "mochi", "pepper", "pickle"]));
    assert.deepEqual((await readBook("two", sql)).discoveries, []);
    let rows = (await db.query("SELECT event_key, state FROM cuycard_notifications WHERE user_id = 'one' ORDER BY event_key")).rows;
    assert.equal(rows.length, 5);
    assert.equal(rows.find(row => row.event_key === "collection:sounds").state, "pending");
    await saveDiscoveries("one", friends.map(friend => friend.id), true, sql);
    rows = (await db.query("SELECT event_key, state FROM cuycard_notifications WHERE user_id = 'one' ORDER BY event_key")).rows;
    assert.equal(rows.length, friends.length + collections.length);
    assert.equal(rows.find(row => row.event_key === "collection:movements").state, "pending");
    assert.equal(rows.find(row => row.event_key === "collection:foods").state, "pending");
  } finally {
    await db.close();
  }
});

test("completing movement friends does not require other collections", async () => {
  const { db, sql } = await setup();
  try {
    const movementIds = friends.filter(friend => friend.category === "movements").map(friend => friend.id);
    await setNotifications("one", true, sql);
    await saveDiscoveries("one", movementIds, true, sql);
    const rows = (await db.query("SELECT event_key FROM cuycard_notifications WHERE user_id = 'one'")).rows;
    assert.ok(rows.some(row => row.event_key === "collection:movements"));
    assert.ok(!rows.some(row => row.event_key === "collection:sounds"));
    assert.ok(!rows.some(row => row.event_key === "collection:foods"));
  } finally {
    await db.close();
  }
});

test("existing discoveries count toward the new food collection", async () => {
  const { db, sql } = await setup();
  try {
    await db.query("INSERT INTO cuycard_discoveries (user_id, friend_id) VALUES ('one', 'willow'), ('one', 'dottie'), ('one', 'gus')");
    await setNotifications("one", true, sql);
    await saveDiscoveries("one", ["maple"], true, sql);
    assert.deepEqual(new Set((await readBook("one", sql)).discoveries), new Set(["willow", "dottie", "gus", "maple"]));
    const rows = (await db.query("SELECT event_key FROM cuycard_notifications WHERE user_id = 'one'")).rows;
    assert.ok(rows.some(row => row.event_key === "collection:foods"));
    assert.ok(!rows.some(row => row.event_key === "collection:movements"));
  } finally {
    await db.close();
  }
});

test("notifications require opt-in and a verified email, and disabling skips pending emails", async () => {
  const { db, sql } = await setup();
  try {
    await saveDiscoveries("one", ["biscuit"], true, sql);
    await setNotifications("one", true, sql);
    await saveDiscoveries("one", ["mochi"], false, sql);
    await saveDiscoveries("one", ["pepper"], true, sql);
    await setNotifications("one", false, sql);
    const rows = (await db.query("SELECT state FROM cuycard_notifications WHERE user_id = 'one'")).rows;
    assert.deepEqual(rows.map(row => row.state), ["skipped", "skipped", "skipped"]);
  } finally {
    await db.close();
  }
});

test("notification failures remain retryable and successful retries are not resent", async () => {
  const { db, sql } = await setup();
  try {
    await setNotifications("one", true, sql);
    await saveDiscoveries("one", ["biscuit"], true, sql);
    const user = { id: "one", email: "player@example.invalid", emailVerified: true };
    const requests = [];
    const failing = { emails: { send: async () => ({ error: { name: "test_failure" } }) } };
    const succeeding = { emails: { send: async (message, options) => {
      requests.push({ message, options });
      return { data: { id: "test" }, error: null };
    } } };
    const warning = await sendPendingNotifications(user, sql, failing, "Cuycard <updates@example.invalid>");
    assert.match(warning, /couldn't be sent/);
    assert.equal((await db.query("SELECT state FROM cuycard_notifications")).rows[0].state, "pending");
    assert.equal(await sendPendingNotifications(user, sql, succeeding, "Cuycard <updates@example.invalid>"), null);
    assert.equal(await sendPendingNotifications(user, sql, succeeding, "Cuycard <updates@example.invalid>"), null);
    assert.equal(requests.length, 1);
    assert.equal(requests[0].message.to[0], user.email);
    assert.match(requests[0].options.idempotencyKey, /^cuycard\//);
  } finally {
    await db.close();
  }
});
