import { useState } from "react";

const { sin, cos, PI, hypot } = Math;
function center(t: number) {
  const r = 2.05 + 0.92 * cos(3 * t);
  return [r * cos(2 * t), r * sin(2 * t), 1.2 * sin(3 * t)];
}
function ring(t: number) {
  const c = center(t),
    d = center(t + 0.001).map((x, i) => x - c[i]);
  const [x, y, z] = d.map((v) => v / hypot(...d)),
    l = hypot(x, y);
  const a = [y / l, -x / l, 0],
    b = [(z * x) / l, (z * y) / l, -l];
  return Array.from({ length: 36 }, (_, j) => {
    const u = (j * PI) / 18 + t * 2;
    return c.map((v, i) => v + 0.67 * (a[i] * cos(u) + b[i] * sin(u)));
  });
}
const rings = Array.from({ length: 288 }, (_, i) => ring((i * PI) / 144));
const xy = ([x, y]: number[]) => x.toFixed(3) + " " + y.toFixed(3);
const segments = rings
  .map((r, i) => {
    const next = rings[(i + 1) % rings.length];
    const depth = center((i * PI) / 144)[2];
    return {
      depth,
      path:
        r.map((p, j) => "M" + xy(p) + "L" + xy(next[j])).join("") +
        (i % 2 ? "" : "M" + r.map(xy).join("L") + "Z"),
    };
  })
  .sort((a, b) => a.depth - b.depth);
const mesh = segments.map(({ depth, path }, i) => (
  <path key={i} d={path} opacity={0.54 + 0.32 * depth} />
));
export default function Knot() {
  const [angle, rotate] = useState(0);
  return (
    <div
      className="art"
      aria-hidden
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        rotate(((e.clientX - box.left) / box.width - 0.5) * 22);
      }}
      onPointerLeave={() => rotate(0)}
    >
      <svg
        viewBox="-4 -4 8 8"
        style={{ transform: "rotate(" + (angle - 16) + "deg)" }}
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth=".014"
          strokeLinecap="round"
        >
          {mesh}
        </g>
      </svg>
    </div>
  );
}
