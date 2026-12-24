import { getAuth } from "../../../../lib/auth";

export const dynamic = "force-dynamic";

async function handle(request, context) {
  try {
    return await getAuth().handler()[request.method](request, context);
  } catch (error) {
    console.error("Neon Auth request failed:", error);
    return Response.json({ message: "Sign-in is temporarily unavailable. Please try again later." }, { status: 503 });
  }
}

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const PATCH = handle;
export const DELETE = handle;
