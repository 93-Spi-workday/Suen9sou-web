import { NextResponse } from "next/server";
import { computeChart, validateInput } from "@/lib/chart";

/** POST { date: "YYYY-MM-DD", hourIndex: 0–12, gender: "男" | "女" } → 命盤 JSON。
 *  之後寫報告嘅流程會用呢個,確保 AI 只係讀程式排好嘅盤。 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "要用 JSON" }, { status: 400 });
  }
  try {
    const input = validateInput(body);
    return NextResponse.json(computeChart(input));
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "排唔到盤" }, { status: 400 });
  }
}
