import { admin } from "@/lib/firebaseAdmin";
import { NextRequest, NextResponse } from "next/server";
import { Query, DocumentData } from "firebase-admin/firestore";
import { z } from "zod";
import { AboutItemSchema } from "@/lib/schemas/aboutSchema";

const getHandler = async (_req: NextRequest, _: {}) => {
  const db = admin.firestore();

  let query: Query<DocumentData> = db.collection("about");

  query = query.orderBy("order", "asc");

  const snapshot = await query.get();

  const response = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return NextResponse.json(response, { status: 200 });
};

const BodySchema = z.array(AboutItemSchema).length(6);

const putHandler = async (req: NextRequest, _: {}) => {
  try {
    const body = await req.json();

    // validate input
    const items = BodySchema.parse(body);

    const db = admin.firestore();
    const batch = db.batch();

    const snapshot = await db.collection("about").get();

    if (snapshot.empty) {
      return NextResponse.json(
        {
          error: "No about me found",
        },
        { status: 404 }
      );
    }

    // order docs by order
    const docsByOrder = new Map<number, FirebaseFirestore.DocumentReference>();

    snapshot.docs.forEach((doc) => {
      const data = doc.data();
      if (typeof data.order === "number") {
        docsByOrder.set(data.order, doc.ref);
      }
    });

    for (const item of items) {
      const docRef = docsByOrder.get(item.order);

      if (!docRef) {
        return NextResponse.json(
          { error: `Missing document for order ${item.order}` },
          { status: 400 }
        );
      }

      batch.update(docRef, {
        text: item.text,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }

    await batch.commit();

    return NextResponse.json(true, { status: 200 });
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
export const PUT = putHandler;
