// Generates a jagged lightning path via recursive midpoint displacement.
// Deterministic-ish but seeded by Math.random at build time of each bolt.
// Returns an SVG path string plus optional fork paths.

export type BoltPaths = { main: string; forks: string[] };

function midpointDisplace(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  displace: number,
  detail: number,
  pts: [number, number][]
) {
  if (displace < detail) {
    pts.push([x2, y2]);
    return;
  }
  const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
  const my = (y1 + y2) / 2 + (Math.random() - 0.5) * displace * 0.4;
  midpointDisplace(x1, y1, mx, my, displace / 2, detail, pts);
  midpointDisplace(mx, my, x2, y2, displace / 2, detail, pts);
}

function toPath(pts: [number, number][]): string {
  return pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
    .join(" ");
}

/**
 * Build a bolt from (x1,y1) to (x2,y2) inside a viewBox.
 * displace controls jaggedness; forks adds branching offshoots.
 */
export function makeBolt(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  displace = 90,
  forkCount = 2
): BoltPaths {
  const pts: [number, number][] = [[x1, y1]];
  midpointDisplace(x1, y1, x2, y2, displace, 6, pts);
  const main = toPath(pts);

  const forks: string[] = [];
  for (let f = 0; f < forkCount; f++) {
    if (pts.length < 4) break;
    const i = Math.floor(Math.random() * (pts.length - 2)) + 1;
    const [bx, by] = pts[i];
    const fx = bx + (Math.random() - 0.5) * displace * 2;
    const fy = by + Math.abs(y2 - y1) * (0.1 + Math.random() * 0.18);
    const fp: [number, number][] = [[bx, by]];
    midpointDisplace(bx, by, fx, fy, displace * 0.5, 6, fp);
    forks.push(toPath(fp));
  }
  return { main, forks };
}
