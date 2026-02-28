import { admin } from "@/lib/firebaseAdmin";
import { DocumentData, Query } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";

const getHandler = async (
  _req: NextRequest,
  { params }: { params: Promise<{ category: string }> }
) => {
  const { category } = await params;

  if (!category)
    return NextResponse.json({ error: "Bad Request" }, { status: 400 });

  const db = admin.firestore();

  let query: Query<DocumentData> = db.collection("techstacks");

  //   query = query.where("categoryId", "==", category).orderBy("order", "asc");
  query = query.where("categoryId", "==", category);

  const snapshot = await query.get();

  const response = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return NextResponse.json(response, { status: 200 });
};

export const GET = getHandler;
