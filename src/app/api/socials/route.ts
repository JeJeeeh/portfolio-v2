import { admin } from "@/lib/firebaseAdmin";
import { SocialLinkItemSchema } from "@/lib/schemas/socialLinkSchema";
import { DocumentData, Query } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const getHandler = async (_req: NextRequest, _: {}) => {
  const db = admin.firestore();

  let query: Query<DocumentData> = db.collection("socialLinks");

  query = query.orderBy("name", "asc");

  const snapshot = await query.get();

  const response = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return NextResponse.json(response, { status: 200 });
};

const BodySchema = z.array(SocialLinkItemSchema);

const putHandler = async (req: NextRequest, _: {}) => {
  try {
    const body = await req.json();

    const items = BodySchema.parse(body);

    const db = admin.firestore();
    const batch = db.batch();

    const snapshot = await db.collection("socialLinks").get();

    if (snapshot.empty) {
      return NextResponse.json(
        {
          error: "No social links found",
        },
        { status: 404 }
      );
    }

    const docsByName = new Map<
      string,
      {
        ref: FirebaseFirestore.DocumentReference;
        url: string;
        enabled: boolean;
      }
    >();

    snapshot.docs.forEach((doc) => {
      const data = doc.data();
      docsByName.set(data.name, {
        ref: doc.ref,
        url: data.url,
        enabled: data.enabled,
      });
    });

    let hasUpdates = false;

    console.log(items);
    console.log(docsByName);

    // Compare & update only changed urls
    for (const item of items) {
      const existing = docsByName.get(item.name);

      if (!existing) continue;

      if (existing.url !== item.url || existing.enabled !== item.enabled) {
        batch.update(existing.ref, {
          url: item.url,
          enabled: item.enabled,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });
        hasUpdates = true;
      }
    }

    if (!hasUpdates) {
      return NextResponse.json(true, { status: 200 });
    }

    await batch.commit();

    return NextResponse.json(true, { status: 200 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.errors }, { status: 400 });
    }
  }
};

export const GET = getHandler;
export const PUT = putHandler;
