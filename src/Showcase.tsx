import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  X,
  Coffee,
  MapPin,
  BriefcaseBusiness,
  BookOpen,
  Check,
} from "lucide-react";

export function Cat() {
  const eyes = useRef<SVGGElement>(null);
  useEffect(() => {
    function follow(ev: PointerEvent) {
      if (
        !eyes.current ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const r = eyes.current.getBoundingClientRect(),
        dx = ev.clientX - r.left - r.width / 2,
        dy = ev.clientY - r.top;
      const d = Math.max(100, Math.hypot(dx, dy));
      eyes.current.setAttribute(
        "transform",
        "translate(" + (3 * dx) / d + " " + (3 * dy) / d + ")",
      );
    }
    window.addEventListener("pointermove", follow);
    return () => window.removeEventListener("pointermove", follow);
  }, []);
  return (
    <svg className="cat" viewBox="0 0 72 60" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 30Q4 1 9 2L26 13Q36 10 46 13L63 2Q68 0 65 31C73 66 0 66 7 30"
      />
      <g fill="#fff9de">
        <ellipse cx="24" cy="31" rx="9" ry="10" />
        <ellipse cx="48" cy="31" rx="9" ry="10" />
      </g>
      <g ref={eyes}>
        <ellipse cx="24" cy="31" rx="4" ry="6" />
        <ellipse cx="48" cy="31" rx="4" ry="6" />
      </g>
      <path d="M32 40h8l-4 4Z" fill="#ff794b" />
      <path
        stroke="currentColor"
        strokeWidth="2"
        d="m13 39-13-2m14 6L1 46m58-7 13-2m-14 6 13 3"
      />
    </svg>
  );
}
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
const gallery = [
  { src: "bingo.png", title: "Job search" },
  { src: "jobs.png", title: "Employer history" },
  { src: "extension.jpg", title: "Chrome extension" },
];
const map = [{ src: "tipplers.png", title: "Los Angeles cocktail map" }];
function Gallery({ isMap }: { isMap: boolean }) {
  const [slide, set] = useState(0),
    dialog = useRef<HTMLDialogElement>(null);
  const slides = isMap ? map : gallery;
  const { src, title } = slides[slide];
  const move = (dir: number) =>
    set((v) => (v + slides.length + dir) % slides.length);
  const touch = useRef(0);
  const controls = (
    <div className="controls">
      {!isMap && (
        <button aria-label="Previous screenshot" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
      )}
      <span aria-live="polite">
        {!isMap && "0" + (slide + 1) + " / 03 · "}
        {title}
      </span>
      {!isMap && (
        <button aria-label="Next screenshot" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      )}
    </div>
  );
  const shot = (
    <img
      key={src}
      src={process.env.PUBLIC_URL + "/work/" + src}
      alt={(isMap ? "Tipplers" : "BingoCareer") + " — " + title}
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
        aria-label="Enlarge screenshot"
        onClick={() => dialog.current?.showModal()}
      >
        {shot}
        <span>
          <Maximize2 />
        </span>
      </button>
      {controls}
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
type Project = {
  name: string;
  tech: string[];
  details: string[];
  link?: string;
  label?: string;
};
const labels = [
  "Job search platform",
  "AI search & retrieval",
  "Interactive map",
];
const stories = [
  "I wanted to know which companies had filed H-1B petitions without opening another tab. I built a Chrome extension and a job board around 72,000 filing records.",
  "I built a bilingual search tool for 100+ cafés around USC. It combines natural language with filters for things like outlets and noise. Try a few filters in the sample.",
  "I built a map for finding a cocktail bar in Los Angeles. Filter by price, mood or a favorite spirit, then save a shortlist for the evening.",
];
const proof = [
  "70+ extension users · 4 job boards",
  "Under 250 ms at p95 · 30% faster",
  "30 bars · 1 city",
];
function Comparison() {
  const [after, show] = useState(true);
  return (
    <div className="comparison">
      <div className="line">
        <button aria-pressed={!after} onClick={() => show(false)}>
          Original rules
        </button>
        <button aria-pressed={after} onClick={() => show(true)}>
          With exceptions
        </button>
      </div>
      <div className="track">
        <div style={{ width: after ? "22.05%" : "100%" }} />
      </div>
      <strong aria-live="polite">
        {after ? "153 false flags · 78% fewer" : "694 false flags"}
      </strong>
    </div>
  );
}
export default function Showcase({ items }: { items: Project[] }) {
  const [index, select] = useState(0);
  const p = items[index],
    icons = [BriefcaseBusiness, Coffee, MapPin];
  const study = useRef<HTMLDialogElement>(null);
  return (
    <section id="projects" aria-label="Selected projects">
      <div className="tabs">
        {items.map((item, i) => {
          const Icon = icons[i];
          return (
            <button
              key={item.name}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <Icon />
              {item.name}
            </button>
          );
        })}
      </div>
      <div key={index} className={"sheet theme" + index}>
        <div className="info">
          <small>
            0{index + 1} / {labels[index]}
          </small>
          <h2>{p.name}</h2>
          <p>{stories[index]}</p>
          <b>{proof[index]}</b>
          <div className="links">
            <a
              className="primary"
              href={index === 0 ? "https://bingocareer.com/" : p.link}
              target="_blank"
              rel="noreferrer"
            >
              {["Visit site", "Source code", "Open map"][index]}{" "}
              <ArrowUpRight />
            </a>
            <button onClick={() => study.current?.showModal()}>
              <BookOpen />
              Case study
            </button>
          </div>
        </div>
        {index === 1 ? <CafeDemo /> : <Gallery isMap={index === 2} />}
        <dialog
          className="study"
          ref={study}
          aria-label={p.name + " case study"}
          onClick={(e) => {
            if (e.currentTarget === e.target) study.current?.close();
          }}
        >
          <div>
            <button
              className="close"
              aria-label="Close case study"
              onClick={() => study.current?.close()}
            >
              <X />
            </button>
            <small>Engineering notes</small>
            <h2>{p.name}</h2>
            <b>{p.tech.join(" · ")}</b>
            <p>
              {index === 0
                ? "I tested the same 8,607 listings twice. The first version mistook common legal disclaimers for restrictions on visa sponsorship. I added exceptions for those phrases and ran the test again."
                : stories[index]}
            </p>
            {index === 0 && <Comparison />}
            <ul>
              {p.details.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <a
              className="primary"
              href={p.link}
              target="_blank"
              rel="noreferrer"
            >
              {p.label}
              <ArrowUpRight />
            </a>
          </div>
        </dialog>
      </div>
    </section>
  );
}
