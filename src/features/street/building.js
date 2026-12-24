// How a company looks as a house. Pure rules, no browser.
export const SLOT = 176;
export const EDGE = 72; // free road at both ends, so the arrows never cover a house
export const FLOOR = 24;
export const BASE = 46;
export const MAX_FLOORS = 11;
export const MAX_COLUMNS = 5;

export function hashOf(id) {
  let hash = 2166136261;
  for (const letter of id) hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619);
  hash = Math.imul(hash ^ (hash >>> 15), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  return (hash ^ (hash >>> 16)) >>> 0;
}

/** One lit window is one employee. A house has at most 55 windows, so a bigger company simply has all of them lit. */
export function planBuilding({ id, count }) {
  const hash = hashOf(id);
  const wanted = 3 + (hash % 3);
  const columns = Math.min(MAX_COLUMNS, Math.max(wanted, Math.ceil(count / MAX_FLOORS)));
  const floors = Math.max(1, Math.min(MAX_FLOORS, Math.ceil(count / columns)));
  return {
    columns,
    floors,
    lit: Math.min(count, columns * floors),
    width: columns * 22 + 22,
    height: floors * FLOOR + BASE,
    colour: (hash >>> 4) % 6,
    roof: (hash >>> 8) % 4,
    awning: (hash >>> 12) % 6,
  };
}
