export const runtime = "nodejs";

import { NextRequest } from "next/server";
import { compileMDX } from "next-mdx-remote/rsc";

/** POST /api/validate — validate MDX body, no auth needed (content not saved) */
export async function POST(req: NextRequest) {
  let body: { body: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  try {
    await compileMDX({ source: body.body ?? "" });
    return Response.json({ ok: true });
  } catch (err) {
    return Response.json({ ok: false, error: String(err) });
  }
}
