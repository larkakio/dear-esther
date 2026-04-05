/**
 * Grid cells: # wall, . floor, S story fragment, E exit, P start
 */
export type CellKind = "wall" | "floor" | "story" | "exit";

export type LevelDef = {
  id: 1 | 2;
  title: string;
  rows: string[];
  /** Minimum story tiles to collect before exit counts */
  storiesRequired: number;
};

/** Level 1 — small field, one memory fragment before the beacon */
export const LEVEL_1: LevelDef = {
  id: 1,
  title: "Chapter I — First signal",
  rows: [
    "#####",
    "#P..#",
    "#.S.#",
    "#..E#",
    "#####",
  ],
  storiesRequired: 1,
};

/** Level 2 — wider drift, two fragments */
export const LEVEL_2: LevelDef = {
  id: 2,
  title: "Chapter II — Deeper static",
  rows: [
    "#######",
    "#P....#",
    "#.#S#.#",
    "#.....#",
    "#.S...#",
    "#...E.#",
    "#######",
  ],
  storiesRequired: 2,
};

export type ParsedLevel = {
  def: LevelDef;
  width: number;
  height: number;
  grid: CellKind[][];
  start: { x: number; y: number };
};

export function parseLevel(def: LevelDef): ParsedLevel {
  const height = def.rows.length;
  const width = def.rows[0]?.length ?? 0;
  const grid: CellKind[][] = [];
  let start = { x: 1, y: 1 };

  for (let y = 0; y < height; y++) {
    const row: CellKind[] = [];
    const line = def.rows[y]!;
    for (let x = 0; x < width; x++) {
      const c = line[x]!;
      switch (c) {
        case "#":
          row.push("wall");
          break;
        case ".":
          row.push("floor");
          break;
        case "S":
          row.push("story");
          break;
        case "E":
          row.push("exit");
          break;
        case "P":
          row.push("floor");
          start = { x, y };
          break;
        default:
          row.push("floor");
      }
    }
    grid.push(row);
  }

  return { def, width, height, grid, start };
}

export function canWalk(cell: CellKind): boolean {
  return cell !== "wall";
}
