import { NextRequest, NextResponse } from "next/server";

const MAX_ITEMS = 5;

function buildResponse(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });

  const raw = req.cookies.get("recently_viewed")?.value ?? "";

  let ids: string[] = [];
  try {
    const decoded = raw ? decodeURIComponent(raw) : "";
    const parsed = decoded ? JSON.parse(decoded) : [];
    ids = Array.isArray(parsed) ? parsed : [];
  } catch {
    ids = [];
  }

  const newIds = [id, ...ids.filter((x) => x !== id)].slice(0, MAX_ITEMS);

  const res = NextResponse.json({ ok: true, items: newIds });
  res.cookies.set("recently_viewed", encodeURIComponent(JSON.stringify(newIds)), {
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });

  return res;
}

export function GET(req: NextRequest) {
  return buildResponse(req);
}

export function POST(req: NextRequest) {
  return buildResponse(req);
}
