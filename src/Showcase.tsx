import { useState, useRef } from "react";
import { ArrowRight, ArrowLeft, X, Coffee, Check, Images } from "lucide-react";
import { projects } from "./content";
const cafes = [
  {
    name: "Fig Street Coffee",
    tags: ["Quiet", "Outlets", "Wi-Fi"],
    price: "$$",
  },
  { name: "West Patio", tags: ["Outdoor", "Wi-Fi"], price: "$" },
  { name: "Library Roast", tags: ["Quiet", "Outdoor", "Outlets"], price: "$$" },
  { name: "Corner Cup", tags: ["Outlets", "Wi-Fi"], price: "$" },
];
function CafeDemo() {
  const [filters, update] = useState<string[]>(["Quiet"]);
  const matches = cafes.filter((c) => filters.every((f) => c.tags.includes(f)));
  return (
    <div className="cafe">
      <div className="line">
        <b>
          <Coffee />
          CoffeeCompass
        </b>
        <small>Sample data</small>
      </div>
      <h3>What’s your ideal café?</h3>
      <div className="choices">
        {["Quiet", "Outlets", "Wi-Fi", "Outdoor"].map((f) => {
          const on = filters.includes(f);
          return (
            <button
              key={f}
              aria-pressed={on}
              onClick={() =>
                update(on ? filters.filter((x) => x !== f) : [...filters, f])
              }
            >
              {on && <Check />}
              {f}
            </button>
          );
        })}
      </div>
      <div className="line">
        <small aria-live="polite">
          {matches.length} {matches.length === 1 ? "match" : "matches"}
        </small>
        <button onClick={() => update([])}>Clear filters</button>
      </div>
      <div className="matches">
        {matches.map((c) => (
          <div key={c.name}>
            <strong>{c.name}</strong> {c.price}
            <br />
            <small>{c.tags.join(" · ")}</small>
          </div>
        ))}
        {!matches.length && <p>Try removing a filter to see more cafés.</p>}
      </div>
    </div>
  );
}
const galleries = {
  trojanwalk: {
    label: "Campus preview",
    slides: [
      { src: "usc-sandbox.jpg", title: "University Park Campus at night" },
    ],
  },
  bingocareer: {
    label: "Screenshots",
    slides: [
      { src: "bingo.png", title: "Job search" },
      { src: "jobs.png", title: "Employer history" },
      { src: "extension.jpg", title: "Chrome extension" },
    ],
  },
  tipplers: {
    label: "Map preview",
    slides: [{ src: "tipplers.png", title: "Los Angeles cocktail map" }],
  },
};
export function Gallery({ id }: { id: keyof typeof galleries }) {
  const [slide, set] = useState(0),
    dialog = useRef<HTMLDialogElement>(null);
  const { label, slides } = galleries[id];
  const multiple = slides.length > 1;
  const { src, title } = slides[slide];
  const move = (dir: number) =>
    set((v) => (v + slides.length + dir) % slides.length);
  const touch = useRef(0);
  const controls = (
    <div className="controls">
      {multiple && (
        <button aria-label="Previous screenshot" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
      )}
      <span aria-live="polite">
        {multiple && `${slide + 1} / ${slides.length} · `}
        {title}
      </span>
      {id === "trojanwalk" && (
        <a
          className="credit"
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
        >
          © OpenStreetMap contributors
        </a>
      )}
      {multiple && (
        <button aria-label="Next screenshot" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      )}
    </div>
  );
  const shot = (
    <img
      key={src}
      loading="lazy"
      src={process.env.PUBLIC_URL + "/work/" + src}
      alt={projects[id].name + " — " + title}
    />
  );
  return (
    <div
      className="gallery"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 55) move(dx < 0 ? 1 : -1);
      }}
    >
      <button
        className="preview"
        aria-haspopup="dialog"
        aria-label={`View ${projects[id].name} ${label.toLowerCase()}`}
        onClick={() => dialog.current?.showModal()}
      >
        <Images /> {label}
      </button>
      <dialog
        ref={dialog}
        aria-label="Project screenshots"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onClick={(e) => {
          if (e.currentTarget === e.target) dialog.current?.close();
        }}
      >
        <button
          className="close"
          aria-label="Close preview"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {shot}
        {controls}
      </dialog>
    </div>
  );
}
export function Demo() {
  const modal = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="query"
        aria-haspopup="dialog"
        onClick={() => modal.current?.showModal()}
        aria-label="Try CoffeeCompass sample filters"
      >
        <Coffee /> Try sample filters
      </button>
      <dialog
        className="demo"
        aria-label="CoffeeCompass sample filters"
        ref={modal}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <button
          aria-label="Close demo"
          className="close"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <CafeDemo />
      </dialog>
    </>
  );
}
