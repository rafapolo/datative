import { describe, expect, test } from "bun:test";
import { hiddenNodes, leavesUnder, yearOfKey, yearTicks, type FilterTree } from "../src/graph-filters";

// root ─ socios ─ s1, s2 (undated)
//      ├ src ─ hubA ─ a1 (2010), a2 (2020)
//      │     └ hubB ─ b1 (2022)
//      └ hubC ─ c1 (undated)
const tree: FilterTree = {
  root: "root",
  children: new Map([
    ["root", ["socios", "src", "hubC"]],
    ["socios", ["s1", "s2"]],
    ["src", ["hubA", "hubB"]],
    ["hubA", ["a1", "a2"]],
    ["hubB", ["b1"]],
    ["hubC", ["c1"]],
  ]),
};
const groups = new Set(["socios", "src", "hubA", "hubB", "hubC"]);
const years: Record<string, number> = { a1: 2010, a2: 2020, b1: 2022 };
const all = ["root", "socios", "s1", "s2", "src", "hubA", "a1", "a2", "hubB", "b1", "hubC", "c1", "loose"];
const run = (hiddenChips: string[], untilYear: number | null, extraYears: Record<string, number> = {}) =>
  [...hiddenNodes(tree, all, (id) => groups.has(id), (id) => ({ ...years, ...extraYears })[id] ?? null, {
    hiddenChips: new Set(hiddenChips),
    untilYear,
  })].sort();

describe("hiddenNodes", () => {
  test("no filter hides nothing", () => {
    expect(run([], null)).toEqual([]);
  });

  test("a chip hides its whole subtree", () => {
    expect(run(["src"], null)).toEqual(["a1", "a2", "b1", "hubA", "hubB", "src"]);
  });

  test("the timeline hides later records and hubs left empty, never undated ones", () => {
    expect(run([], 2015)).toEqual(["a2", "b1", "hubB"]);
    expect(run([], 2000)).toEqual(["a1", "a2", "b1", "hubA", "hubB", "src"]);
  });

  test("nodes outside the tree go by their date alone", () => {
    expect(run([], 2015, { loose: 2016 })).toContain("loose");
    expect(run([], 2017, { loose: 2016 })).not.toContain("loose");
  });

  test("the root is never hidden", () => {
    expect(run(["socios", "src", "hubC"], 1990)).not.toContain("root");
  });
});

test("yearOfKey drops placeholder and future dates", () => {
  expect(yearOfKey(20140315)).toBe(2014);
  expect(yearOfKey(10000101)).toBeNull();
  expect(yearOfKey(19000101)).toBeNull();
  expect(yearOfKey(29990101)).toBeNull();
  expect(yearOfKey(null)).toBeNull();
});

test("leavesUnder", () => {
  expect(leavesUnder(tree, "src")).toEqual(["a1", "a2", "b1"]);
  expect(leavesUnder(tree, "c1")).toEqual(["c1"]);
});

test("yearTicks picks a round step", () => {
  expect(yearTicks(2018, 2024)).toEqual([2018, 2019, 2020, 2021, 2022, 2023, 2024]);
  expect(yearTicks(1977, 2026)).toEqual([1980, 1990, 2000, 2010, 2020]);
});
