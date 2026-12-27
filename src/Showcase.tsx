import { useState, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Maximize2,
  X,
  Coffee,
  Check,
  ArrowUpRight,
  ChevronDown,
  Search,
} from "lucide-react";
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
        aria-label={
          isMap ? "Enlarge Tipplers map" : "View BingoCareer screenshots"
        }
        onClick={() => dialog.current?.showModal()}
      >
        {shot}
        <span>
          <Maximize2 />
        </span>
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
const works = [
  {
    name: "BingoCareer",
    href: "https://bingocareer.com/",
    action: "Website",
    summary:
      "I built a job board and a Chrome extension that show employers’ H-1B filing history. 70+ people use the extension across four job boards.",
    notes: [
      "I used openpyxl to turn 555 MB of U.S. Department of Labor filings into 72,000 PostgreSQL records. The React app and extension share a FastAPI backend.",
      "The classifier sometimes read legal disclaimers as refusals to sponsor. Adding exceptions cut false flags from 694 to 153 across the same 8,607 job listings.",
      "On 268 labeled postings, the rules matched the 0.95 F1 score of two local models (7B and 14B) and had higher precision.",
    ],
  },
  {
    name: "CoffeeCompass",
    href: "https://github.com/ggggzj/Coffee-Compass",
    action: "GitHub",
    summary:
      "Search 100+ cafés near USC in English or Chinese. In load tests, 95% of searches took under 250 ms.",
    notes: [
      "I combined pgvector similarity search with SQL filters for requests like “a quiet café with outlets.”",
      "An HNSW index, cached queries and batched embeddings reduced p95 latency by 30% in k6 tests.",
      "The agent sometimes repeated the same search seven times. I revised the prompt, limited tool calls and added a test that checks for one search per turn.",
    ],
  },
  {
    name: "Tipplers",
    href: "https://ggggzj.github.io/Tipplers-Cocktail-Map/",
    action: "Open map",
    summary:
      "I mapped 30 cocktail bars in Los Angeles. You can filter by price, atmosphere or spirit and save your favorites.",
    notes: [],
  },
];
function Demo() {
  const modal = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="query"
        onClick={() => modal.current?.showModal()}
        aria-label="Try CoffeeCompass sample filters"
      >
        <span>
          <Search />
          Quiet café with outlets
        </span>
        <span>Try sample filters</span>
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
export default function Showcase() {
  const [expanded, setExpanded] = useState<string[]>([]);
  return (
    <section id="projects">
      <h2>Projects</h2>
      {works.map((w, i) => (
        <article key={w.name} id={w.name.toLowerCase()}>
          <div className="copy">
            <h3>
              <a href={w.href}>
                {w.name}
                <ArrowUpRight />
              </a>
            </h3>
            <p>{w.summary}</p>
            <div className="links">
              <a href={w.href}>{w.action}</a>
              {i === 0 && (
                <a href="https://chromewebstore.google.com/detail/h1b-checker-for-linkedin/fjlefpeahmeahjbadnnogdnailahdafe">
                  Chrome extension
                </a>
              )}
              {i === 2 && (
                <a href="https://github.com/ggggzj/Tipplers-Cocktail-Map">
                  GitHub
                </a>
              )}
              {w.notes.length > 0 && (
                <button
                  className="notes"
                  aria-expanded={expanded.includes(w.name)}
                  aria-controls={w.name + "-notes"}
                  onClick={() =>
                    setExpanded((prev) =>
                      prev.includes(w.name)
                        ? prev.filter((n) => n !== w.name)
                        : [...prev, w.name],
                    )
                  }
                >
                  How I built it <ChevronDown />
                </button>
              )}
            </div>
            <ul hidden={!expanded.includes(w.name)} id={w.name + "-notes"}>
              {w.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <div className="media">
            {i === 1 ? <Demo /> : <Gallery isMap={i === 2} />}
          </div>
        </article>
      ))}
    </section>
  );
}
