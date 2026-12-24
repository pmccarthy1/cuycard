import { getAuth } from "../../../lib/auth";
import { readBook, saveDiscoveries, sendPendingNotifications, setNotifications } from "../../../lib/book";
import { validDiscoveryIds } from "../../../lib/catalog";

export const dynamic = "force-dynamic";

async function userForRequest() {
  const { data, error } = await getAuth().getSession();
  if (error) throw new Error("Could not verify the current session.");
  return data?.user ?? null;
}

function sameOrigin(request) {
  return request.headers.get("origin") === new URL(request.url).origin;
}

export async function GET() {
  try {
    const user = await userForRequest();
    if (!user) return Response.json({ error: "Please sign in." }, { status: 401 });
    const book = await readBook(user.id);
    return Response.json(book);
  } catch (error) {
    console.error("Could not load stamp book:", error);
    return Response.json({ error: "Could not load your stamp book. Please try again." }, { status: 500 });
  }
}

export async function POST(request) {
  if (!sameOrigin(request)) return Response.json({ error: "Invalid request origin." }, { status: 403 });
  try {
    const user = await userForRequest();
    if (!user) return Response.json({ error: "Please sign in." }, { status: 401 });
    let body;
    try {
      body = await request.json();
    } catch (error) {
      if (error instanceof SyntaxError) return Response.json({ error: "Invalid request." }, { status: 400 });
      throw error;
    }
    if (body?.action === "discover") {
      if (!validDiscoveryIds(body.ids)) {
        return Response.json({ error: "Invalid discoveries." }, { status: 400 });
      }
      await saveDiscoveries(user.id, [...new Set(body.ids)], user.emailVerified === true);
    } else if (body?.action === "notifications" && typeof body.enabled === "boolean") {
      if (body.enabled && !user.emailVerified) {
        return Response.json({ error: "Please verify your email before enabling notifications." }, { status: 400 });
      }
      await setNotifications(user.id, body.enabled);
    } else if (body?.action !== "retry-notifications") {
      return Response.json({ error: "Invalid request." }, { status: 400 });
    }
    const book = await readBook(user.id);
    let warning;
    try {
      warning = await sendPendingNotifications(user);
    } catch (error) {
      console.error("Could not send stamp book notifications:", error);
      warning = "Your cards are saved, but an email couldn't be sent. Please retry from your book.";
    }
    return Response.json({ ...book, warning });
  } catch (error) {
    console.error("Could not update stamp book:", error);
    return Response.json({ error: "Could not update your stamp book. Please try again." }, { status: 500 });
  }
}
