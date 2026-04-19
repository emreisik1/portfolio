import { NextResponse } from "next/server";

// Optional: proxies the Instagram follower count via RapidAPI.
// Configure with env vars:
//   INSTAGRAM_USERNAME        — handle to look up
//   INSTAGRAM_DEFAULT_FOLLOWERS — fallback if the upstream call fails
//   RAPIDAPI_KEY              — RapidAPI key
//   RAPIDAPI_HOST             — RapidAPI host (defaults to a common Instagram host)
//
// If any of these are missing, the endpoint returns the default follower count.

export const dynamic = "force-dynamic";

type Payload = { followers: number; source: "live" | "default" };

async function fetchLiveFollowers(): Promise<number | null> {
  const username = process.env.INSTAGRAM_USERNAME;
  const apiKey = process.env.RAPIDAPI_KEY;
  const host =
    process.env.RAPIDAPI_HOST ?? "instagram-scraper-api2.p.rapidapi.com";

  if (!username || !apiKey) return null;

  const url = `https://${host}/v1/info?username_or_id_or_url=${encodeURIComponent(username)}`;
  try {
    const res = await fetch(url, {
      headers: {
        "x-rapidapi-key": apiKey,
        "x-rapidapi-host": host,
      },
      // 10 minute revalidate when deployed.
      next: { revalidate: 600 },
    });
    if (!res.ok) return null;
    const json: unknown = await res.json();
    const data =
      typeof json === "object" && json !== null && "data" in json
        ? (json as { data: Record<string, unknown> }).data
        : (json as Record<string, unknown>);
    const raw =
      (data?.follower_count as number | undefined) ??
      (data?.followers as number | undefined) ??
      (data?.edge_followed_by as { count: number } | undefined)?.count;
    return typeof raw === "number" && raw > 0 ? raw : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const fallback = Number(process.env.INSTAGRAM_DEFAULT_FOLLOWERS ?? "1200");
  const live = await fetchLiveFollowers();
  const payload: Payload = {
    followers: live ?? fallback,
    source: live != null ? "live" : "default",
  };
  return NextResponse.json(payload);
}
