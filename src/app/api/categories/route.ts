import { admin } from "@/lib/firebaseAdmin";
import { DocumentData, Query } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";

const getHandler = async (_req: NextRequest, _: {}) => {
  const db = admin.firestore();

  const query: Query<DocumentData> = db.collection("categories");

  const snapshot = await query.get();

  const response = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return NextResponse.json(response, { status: 200 });
};

export const GET = getHandler;
