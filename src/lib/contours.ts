// Original cartographic artwork generated at build time: contour lines of a
// synthetic elevation field, traced with marching squares. It is schematic and
// does not represent real terrain.
export const MAP = { width: 640, height: 480, west: 41.2, east: 46.8, south: 40.7, north: 43.6 };

export const project = (lon: number, lat: number): [number, number] => [
  ((lon - MAP.west) / (MAP.east - MAP.west)) * MAP.width,
  ((MAP.north - lat) / (MAP.north - MAP.south)) * MAP.height,
];

// [x, y, spreadX, spreadY, height]
const peaks: [number, number, number, number, number][] = [
  [90, 60, 120, 55, 1.0],
  [250, 85, 90, 50, 0.95],
  [390, 120, 110, 55, 0.85],
  [540, 175, 90, 60, 0.7],
  [200, 360, 120, 65, 0.65],
  [350, 430, 130, 60, 0.55],
  [300, 235, 45, 80, 0.32],
  [610, 40, 90, 90, 0.45],
];

const elevation = (x: number, y: number): number =>
  peaks.reduce((sum, [px, py, sx, sy, h]) => sum + h * Math.exp(-(((x - px) / sx) ** 2 + ((y - py) / sy) ** 2)), 0) +
  0.035 * Math.sin(x / 23 + y / 41) +
  0.025 * Math.cos(y / 17 - x / 57);

export const contourPath = (level: number, cell = 8): string => {
  let d = '';
  const f = (n: number) => Math.round(n * 10) / 10;
  for (let y = 0; y < MAP.height; y += cell) {
    for (let x = 0; x < MAP.width; x += cell) {
      const corners: [number, number][] = [[x, y], [x + cell, y], [x + cell, y + cell], [x, y + cell]];
      const values = corners.map(([cx, cy]) => elevation(cx, cy) - level);
      const cuts: [number, number][] = [];
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        const a = values[i]!;
        const b = values[j]!;
        if (a > 0 === b > 0) continue;
        const t = a / (a - b);
        const [ax, ay] = corners[i]!;
        const [bx, by] = corners[j]!;
        cuts.push([f(ax + (bx - ax) * t), f(ay + (by - ay) * t)]);
      }
      for (let i = 0; i + 1 < cuts.length; i += 2) d += `M${cuts[i]!.join(' ')}L${cuts[i + 1]!.join(' ')}`;
    }
  }
  return d;
};
