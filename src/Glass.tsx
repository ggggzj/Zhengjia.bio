import { useEffect, useRef, type ReactNode } from "react";

// Paint only the bevel. Progressively magnifying the same patch of the pond
// bends the brushstrokes towards the outside of the rounded glass.
function refract(art: HTMLImageElement, rim: HTMLCanvasElement) {
  if (!art.naturalWidth || !rim.clientWidth) return;
  const ctx = rim.getContext("2d");
  if (!ctx?.roundRect) return;
  const pane = rim.getBoundingClientRect();
  const image = art.getBoundingClientRect();
  const w = pane.width;
  const h = pane.height;
  const radius = parseFloat(getComputedStyle(rim).borderTopLeftRadius);
  const scale = Math.min(2, window.devicePixelRatio || 1);
  const step = 1 / scale;
  const depth = 10;

  rim.width = Math.round(w * scale);
  rim.height = Math.round(h * scale);
  ctx.scale(scale, scale);
  const contour = (d: number) =>
    ctx.roundRect(d, d, w - 2 * d, h - 2 * d, radius - d);
  for (let d = 0; d < depth; d += step) {
    const slope = 1 - d / depth;
    const bend = 28 * slope * slope;
    ctx.save();
    ctx.beginPath();
    contour(d);
    contour(d + step);
    ctx.clip("evenodd");
    ctx.globalAlpha = slope * 0.9;
    ctx.translate(w / 2, h / 2);
    ctx.scale(1 + (2 * bend) / w, 1 + (2 * bend) / h);
    ctx.drawImage(
      art,
      image.left - pane.left - w / 2,
      image.top - pane.top - h / 2,
      image.width,
      image.height,
    );
    ctx.restore();
  }
}

export default function Glass({ children }: { children: ReactNode }) {
  const painting = useRef<HTMLImageElement>(null);
  const edge = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const art = painting.current!;
    const rim = edge.current!;
    if (!window.ResizeObserver) return;
    let frame = 0;
    const redraw = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        refract(art, rim);
      });
    };
    const observer = new ResizeObserver(redraw);
    observer.observe(rim);
    observer.observe(art);
    art.addEventListener("load", redraw);
    window.addEventListener("resize", redraw);
    window.addEventListener("scroll", redraw, { passive: true });
    return () => {
      observer.disconnect();
      art.removeEventListener("load", redraw);
      window.removeEventListener("resize", redraw);
      window.removeEventListener("scroll", redraw);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      {/* Claude Monet, Water Lilies (1906). Art Institute of Chicago, CC0.
          https://www.artic.edu/artworks/16568/water-lilies */}
      <picture className="pond">
        <source
          media="(max-width: 760px), (max-width: 1650px) and (max-resolution: 1dppx)"
          srcSet={process.env.PUBLIC_URL + "/monet-water-lilies-small.webp"}
        />
        <img
          ref={painting}
          src={process.env.PUBLIC_URL + "/monet-water-lilies.webp"}
          alt=""
        />
      </picture>
      <div
        className="terminal"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const pane = event.currentTarget;
          const rect = pane.getBoundingClientRect();
          pane.style.setProperty("--light-x", event.clientX - rect.left + "px");
          pane.style.setProperty("--light-y", event.clientY - rect.top + "px");
        }}
      >
        <canvas className="bevel" ref={edge} aria-hidden="true" />
        {children}
      </div>
    </>
  );
}
