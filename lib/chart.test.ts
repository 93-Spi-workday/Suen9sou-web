import { describe, expect, it } from "vitest";
import { computeChart, validateInput } from "./chart";

describe("computeChart", () => {
  // 示範盤:1993-06-19 15:50 男(申時),已人手核過 14 主星
  const c = computeChart({ date: "1993-06-19", hourIndex: 8, gender: "男" });
  const by = (n: string) => c.palaces.find((p) => p.name === n)!;
  const majors = (n: string) => by(n).major.map((s) => s.name);

  it("命宮在酉,天相獨坐", () => {
    expect(by("命宮").branch).toBe("酉");
    expect(majors("命宮")).toEqual(["天相"]);
  });
  it("身宮在官祿(丑)", () => {
    const body = c.palaces.find((p) => p.isBody)!;
    expect(body.name).toBe("官祿");
    expect(body.branch).toBe("丑");
  });
  it("木三局,紫微在亥", () => {
    expect(c.fiveElements).toBe("木三局");
    expect(c.palaces.find((p) => p.major.some((s) => s.name === "紫微"))!.branch).toBe("亥");
  });
  it("十四主星位置", () => {
    expect(majors("遷移")).toEqual(["廉貞", "破軍"]);
    expect(majors("財帛")).toEqual(["天府"]);
    expect(majors("子女")).toEqual(["天同", "太陰"]);
    expect(majors("夫妻")).toEqual(["武曲", "貪狼"]);
    expect(majors("兄弟")).toEqual(["太陽", "巨門"]);
    expect(majors("父母")).toEqual(["天機", "天梁"]);
    expect(majors("福德")).toEqual(["紫微", "七殺"]);
    expect(c.palaces.reduce((n, p) => n + p.major.length, 0)).toBe(14);
  });
  it("生年四化(癸):破軍祿、巨門權、太陰科、貪狼忌", () => {
    const all = c.palaces.flatMap((p) => p.major);
    const m = Object.fromEntries(all.filter((s) => s.mutagen).map((s) => [s.mutagen, s.name]));
    expect(m).toEqual({ 祿: "破軍", 權: "巨門", 科: "太陰", 忌: "貪狼" });
  });
});

describe("validateInput", () => {
  it("拒絕唔存在嘅日子", () => expect(() => validateInput({ date: "2023-02-30", hourIndex: 0, gender: "男" })).toThrow());
  it("拒絕錯誤時辰", () => expect(() => validateInput({ date: "2000-01-01", hourIndex: 13, gender: "男" })).toThrow());
  it("拒絕錯誤性別", () => expect(() => validateInput({ date: "2000-01-01", hourIndex: 1, gender: "x" })).toThrow());
});

import { clockToHourIndex, shichenOf } from "./grid";
import { SAMPLE } from "./sample";

describe("時辰換算", () => {
  it("鐘數對返 iztro index", () => {
    expect(clockToHourIndex(0)).toBe(0); // 00:00 早子
    expect(clockToHourIndex(59)).toBe(0);
    expect(clockToHourIndex(60)).toBe(1); // 01:00 丑
    expect(clockToHourIndex(950)).toBe(8); // 15:50 申
    expect(clockToHourIndex(1379)).toBe(11); // 22:59 亥
    expect(clockToHourIndex(1380)).toBe(12); // 23:00 晚子
  });
  it("時辰名同範圍", () => {
    expect(shichenOf(950)).toEqual({ i: 8, name: "申", start: 900, end: 1020 });
    expect(shichenOf(1400).name).toBe("子");
    expect(shichenOf(30).name).toBe("子");
  });
});

describe("首頁示範盤", () => {
  it("同 iztro 排出嚟一樣", () => {
    const c = computeChart({ date: "1993-06-19", hourIndex: 8, gender: "男" });
    const pick = (x: typeof c) => x.palaces.map((q) => [q.name, q.branch, q.isBody, q.major.map((s) => s.name + (s.mutagen ?? "")).join()]);
    expect(pick(SAMPLE)).toEqual(pick(c));
  });
});

import { PLACES, toTrueSolar } from "./solar";

describe("真太陽時", () => {
  const hk = PLACES.find((p) => p.name === "香港")!;
  it("示範盤 15:50 香港 → 約 15:26,仍然係申時", () => {
    const r = toTrueSolar("1993-06-19", 950, hk);
    expect(r.offset).toBeGreaterThanOrEqual(-26);
    expect(r.offset).toBeLessThanOrEqual(-23);
    expect(r.date).toBe("1993-06-19");
    expect(clockToHourIndex(r.minutes)).toBe(8);
  });
  it("香港凌晨 00:10 會退返去前一日", () => {
    const r = toTrueSolar("2000-01-01", 10, hk);
    expect(r.date).toBe("1999-12-31");
    expect(r.minutes).toBeGreaterThan(1380);
  });
});

import { toSolarDate } from "./birth";
describe("出生日期", () => {
  const now = new Date("2026-12-12");
  it("西曆", () => {
    expect(toSolarDate("solar", "1993", "6", "19", false, now)).toBe("1993-06-19");
    expect(toSolarDate("solar", "1993", "2", "30", false, now)).toBe("");
    expect(toSolarDate("solar", "2030", "1", "1", false, now)).toBe("");
  });
  it("農曆", () => {
    expect(toSolarDate("lunar", "1993", "4", "30", false, now)).toBe("1993-06-19");
    expect(toSolarDate("lunar", "2020", "4", "1", true, now)).toBe("2020-05-23");
    expect(toSolarDate("lunar", "2021", "4", "1", true, now)).toBe(""); // 2021 冇閏四月
  });
});
