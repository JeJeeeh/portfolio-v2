import { admin } from "@/lib/firebaseAdmin";
import { DocumentData, Query } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const getHandler = async (_req: NextRequest, _: {}) => {
  const db = admin.firestore();

  const query: Query<DocumentData> = db.collection("/projects");

  const snapshot = await query.get();

  const response = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return NextResponse.json(response, { status: 200 });
};

const postHandler = async (req: NextRequest, _: {}) => {
  try {
    const body = await req.json();

    if (!body)
      return NextResponse.json({ error: "Bad request" }, { status: 400 });

    const tags = body.tags.split(";");

    const db = admin.firestore();

    await db.collection("projects").add({
      ...body,
      tags,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      enabled: true,
    });

    return NextResponse.json(true, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.errors }, { status: 400 });
    }

    console.error(err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
};

export const GET = getHandler;
export const POST = postHandler;
