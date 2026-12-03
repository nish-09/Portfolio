import { NextResponse } from "next/server";
import { getLeetCodeStatsWithFallback } from "@/lib/leetcode";

export const revalidate = 3600;

export async function GET() {
  const stats = await getLeetCodeStatsWithFallback();
  return NextResponse.json(stats);
}
