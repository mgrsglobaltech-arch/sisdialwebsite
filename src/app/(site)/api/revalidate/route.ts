import { revalidateTag } from "next/cache";
import { parseBody } from "next-sanity/webhook";
import { CONTENT_TAG } from "@/content";

/** Sanity webhook: on publish, refresh the cached site content. Secret in SANITY_REVALIDATE_SECRET. */
export async function POST(req: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ error: "SANITY_REVALIDATE_SECRET is not set" }, { status: 500 });
  const { isValidSignature, body } = await parseBody<{ _type?: string }>(req as never, secret, true);
  if (!isValidSignature) return Response.json({ error: "Invalid signature" }, { status: 401 });
  revalidateTag(CONTENT_TAG, "max");
  return Response.json({ revalidated: true, type: body?._type ?? null });
}
