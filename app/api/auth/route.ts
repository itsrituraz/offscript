export const runtime = "nodejs";

import { NextRequest } from "next/server";
import { checkPassword } from "@/lib/auth";

/** GET /api/auth — only checks the password, no GitHub calls */
export async function GET(req: NextRequest) {
  const authErr = await checkPassword(req);
  if (authErr) return authErr;
  return Response.json({ ok: true });
}
