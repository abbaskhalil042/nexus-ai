import { and, desc, eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { documents, type NewDocument } from "./model.js";

export const createDocument = async (
  data: Pick<NewDocument, "ownerId" | "title">,
) => {
  const [document] = await db.insert(documents).values(data).returning();
  return document;
};

export const findDocumentsByOwner = (ownerId: number) =>
  db
    .select()
    .from(documents)
    .where(eq(documents.ownerId, ownerId))
    .orderBy(desc(documents.createdAt));

export const findDocumentById = async (id: string, ownerId: number) => {
  const [document] = await db
    .select()
    .from(documents)
    .where(and(eq(documents.id, id), eq(documents.ownerId, ownerId)));
  return document;
};
