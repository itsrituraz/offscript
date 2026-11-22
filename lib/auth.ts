import { timingSafeEqual } from "crypto";

export async function checkPassword(req: Request): Promise<Response | null> {
  const PW = process.env.WRITE_PASSWORD ?? "";
  const incoming = req.headers.get("x-write-password") ?? "";
  let ok = false;
  try {
    if (incoming.length === PW.length && PW.length > 0) {
      ok = timingSafeEqual(Buffer.from(incoming), Buffer.from(PW));
    }
  } catch {
    ok = false;
  }

  if (!ok) {
    // Artificial delay to slow brute-force
    await new Promise((r) => setTimeout(r, 150));
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  return null;
}
