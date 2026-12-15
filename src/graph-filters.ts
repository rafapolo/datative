// What the dataset chips and the timeline hide, worked out over the rooted
// tree the layouts already build (root → hub/source → leaf). Kept free of
// the DOM and of graphology so it can be tested and shared by the 2D
// reducers and the 3D view: one answer to "is this node shown?".

export interface FilterTree {
  root: string;
  children: Map<string, string[]>;
}

export interface FilterState {
  // Layer-1 hubs (children of the root) switched off by their chip.
  hiddenChips: Set<string>;
  // Show only records dated up to this year; null = no time filter.
  untilYear: number | null;
}

// Dates outside this range are noise in the sources (a "1000-01-01", a
// "1900-01-01" placeholder) and are treated as undated rather than
// stretching the timeline across a millennium.
// 1901, not 1900: sources use 1900-01-01 (ANEEL) and 1900-mm-dd (CVM) as
// "unknown"; real records go back to the 1930s (ANM mining processes).
export const MIN_YEAR = 1901;
export function maxYear(): number {
  return new Date().getFullYear() + 1;
}

// A yyyymmdd-ish key (from lookup-sort's rowDateKey) → its year, or null
// when it is missing or implausible.
export function yearOfKey(key: number | null | undefined): number | null {
  if (key == null || !Number.isFinite(key)) return null;
  const year = Math.floor(key / 10000);
  return year >= MIN_YEAR && year <= maxYear() ? year : null;
}

// The set of nodes to hide. Rules:
// - the root is always shown;
// - a chip switched off hides its whole subtree;
// - a dated node is hidden when its year is past `untilYear`; undated
//   nodes (sócios, undated datasets) always stay;
// - a group node (hub/source) with children is hidden once every child is,
//   so the timeline doesn't leave empty hubs behind.
// Nodes outside the tree are judged by their date alone.
export function hiddenNodes(
  tree: FilterTree,
  allNodes: Iterable<string>,
  isGroup: (id: string) => boolean,
  yearOf: (id: string) => number | null,
  state: FilterState,
): Set<string> {
  const hidden = new Set<string>();
  const tooLate = (id: string) => {
    if (state.untilYear == null) return false;
    const y = yearOf(id);
    return y != null && y > state.untilYear;
  };
  const hideSubtree = (id: string) => {
    hidden.add(id);
    for (const c of tree.children.get(id) ?? []) hideSubtree(c);
  };
  const seen = new Set<string>([tree.root]);
  // Returns whether `id` ends up shown.
  const visit = (id: string): boolean => {
    seen.add(id);
    const kids = tree.children.get(id) ?? [];
    let anyKidShown = false;
    for (const k of kids) {
      if (id === tree.root && state.hiddenChips.has(k)) {
        hideSubtree(k);
        markSeen(k);
        continue;
      }
      if (visit(k)) anyKidShown = true;
    }
    if (id === tree.root) return true;
    const shown = !tooLate(id) && !(isGroup(id) && kids.length > 0 && !anyKidShown);
    if (!shown) hidden.add(id);
    return shown;
  };
  const markSeen = (id: string) => {
    seen.add(id);
    for (const c of tree.children.get(id) ?? []) markSeen(c);
  };
  visit(tree.root);
  for (const id of allNodes) {
    if (!seen.has(id) && tooLate(id)) hidden.add(id);
  }
  return hidden;
}

// Leaves under a node (itself when it has no children).
export function leavesUnder(tree: FilterTree, id: string): string[] {
  const kids = tree.children.get(id) ?? [];
  if (kids.length === 0) return [id];
  return kids.flatMap((k) => leavesUnder(tree, k));
}

// Tick years for an axis from `from` to `to`, at most `maxTicks` of them,
// on a round step (1, 2, 5, 10, 20, 25, 50 years).
export function yearTicks(from: number, to: number, maxTicks = 8): number[] {
  const span = Math.max(0, to - from);
  const step = [1, 2, 5, 10, 20, 25, 50].find((s) => span / s <= maxTicks - 1) ?? 100;
  const first = Math.ceil(from / step) * step;
  const ticks: number[] = [];
  for (let y = first; y <= to; y += step) ticks.push(y);
  return ticks;
}
