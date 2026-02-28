import { admin } from "@/lib/firebaseAdmin";
import { NextRequest, NextResponse } from "next/server";
import { serialize } from "cookie";

const postHandler = async (req: NextRequest, _: {}) => {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer "))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const idToken = authHeader.substring(7);

  try {
    const decoded = await admin.auth().verifyIdToken(idToken, true);

    if (!decoded.admin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const expiresIn = 60 * 60 * 24 * 5 * 1000;
    const sessionCookie = await admin
      .auth()
      .createSessionCookie(idToken, { expiresIn });

    const session = serialize("__session", sessionCookie, {
      maxAge: expiresIn / 1000,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    const res = NextResponse.json({ ok: true });
    res.headers.set("Set-Cookie", session);
    return res;
  } catch (err: any) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
};

export const POST = postHandler;
