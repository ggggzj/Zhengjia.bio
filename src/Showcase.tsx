import { useState, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  X,
  Coffee,
  Check,
  Images,
  ScanText,
  Columns2,
  ChevronsLeftRight,
} from "lucide-react";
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
const amenities = [
  { name: "Quiet", pattern: /安静|quiet|silent|peaceful|study/i },
  {
    name: "Outlets",
    pattern: /插座|电源|充电|outlet|socket|plug|charg|power/i,
  },
  { name: "Wi-Fi", pattern: /无线|上网|网络|wi[ -]?fi|internet/i },
  { name: "Outdoor", pattern: /室外|户外|露台|outdoor|patio|outside|terrace/i },
];
function CafeDemo() {
  const [query, setQuery] = useState("安静、有插座的咖啡馆");
  const filters = amenities
    .filter((a) => a.pattern.test(query))
    .map((a) => a.name);
  const matches = cafes.filter((c) => filters.every((f) => c.tags.includes(f)));
  const unknown = query.trim() && !filters.length;
  return (
    <>
      <h3>What’s your ideal café?</h3>
      <input
        className="cafe-search"
        type="search"
        value={query}
        maxLength={120}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search cafés in English or Chinese"
        placeholder="Quiet with outlets"
      />
      <small>Local keyword demo · English or Chinese · Sample cafés</small>
      <div className="choices">
        {amenities.map(({ name: f }) => {
          const on = filters.includes(f);
          return (
            <button
              key={f}
              aria-pressed={on}
              onClick={() =>
                setQuery(
                  (on ? filters.filter((x) => x !== f) : [...filters, f]).join(
                    " + ",
                  ),
                )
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
          {unknown
            ? "Try a filter above"
            : matches.length + (matches.length === 1 ? " match" : " matches")}
        </small>
        <button onClick={() => setQuery("")}>Clear filters</button>
      </div>
      <div className="matches">
        {!unknown &&
          matches.map((c) => (
            <div key={c.name}>
              <strong>{c.name}</strong> {c.price}
              <br />
              <small>{c.tags.join(" · ")}</small>
            </div>
          ))}
        {!matches.length && <p>Try removing a filter to see more cafés.</p>}
      </div>
    </>
  );
}

const postings = [
  {
    label: "Transfers",
    quote: "H-1B transfers accepted. No new visa sponsorship.",
    verdict: "Review both statements",
    reason:
      "The employer distinguishes transfers from new petitions. I show both sentences so job seekers can decide which one applies.",
  },
  {
    label: "Restriction",
    quote: "We cannot provide visa sponsorship for this position.",
    verdict: "Sponsorship restriction",
    reason:
      "The posting explicitly rules out sponsorship for this role. An employer’s past filings don’t change that statement.",
  },
  {
    label: "Legal notice",
    quote: "The company cannot sponsor an export license.",
    verdict: "Visa sponsorship unspecified",
    reason:
      "The phrase refers to an export license. I exclude that match while keeping any separate visa restrictions in the posting.",
  },
];

function JobDemo() {
  const [active, setActive] = useState(postings[0]);
  return (
    <>
      <h3>What does the posting actually say?</h3>
      <small>Sample excerpts based on cases I encountered</small>
      <div className="choices">
        {postings.map((example) => (
          <button
            key={example.label}
            aria-pressed={active === example}
            onClick={() => setActive(example)}
          >
            {example.label}
          </button>
        ))}
      </div>
      <div className="reading" aria-live="polite">
        <blockquote>“{active.quote}”</blockquote>
        <strong>{active.verdict}</strong>
        <p>{active.reason}</p>
      </div>
    </>
  );
}

function Comparison() {
  const [split, setSplit] = useState(48);
  return (
    <>
      <h3>What survives at 20 KB?</h3>
      <div className="line">
        <strong>JPEG</strong>
        <strong>Restored</strong>
      </div>
      <div className="comparison">
        <img
          src={process.env.PUBLIC_URL + "/work/restored.png"}
          alt="Restored trees with distinct branches and visible changes in color"
        />
        <img
          src={process.env.PUBLIC_URL + "/work/jpeg.png"}
          alt="The same trees with blurred edges in the JPEG"
          style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}
        />
        <span style={{ left: split + "%" }}>
          <ChevronsLeftRight aria-hidden="true" />
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          aria-label="Compare JPEG and restored image"
          aria-valuetext={split + "% JPEG, " + (100 - split) + "% restored"}
          onChange={(e) => setSplit(e.currentTarget.valueAsNumber)}
        />
      </div>
      <small>
        Drag to compare crops from our USC project. Both compressed files were
        about 20 KB. Restoration sharpens the branches but also changes the
        foliage color.
      </small>
    </>
  );
}

const demos = {
  coffeecompass: {
    label: "Try bilingual search",
    icon: Coffee,
    view: CafeDemo,
  },
  bingocareer: { label: "Try sample posts", icon: ScanText, view: JobDemo },
  compression: { label: "Compare images", icon: Columns2, view: Comparison },
};

export function Demo({ id }: { id: keyof typeof demos }) {
  const modal = useRef<HTMLDialogElement>(null);
  const { label, icon: Icon, view: View } = demos[id];
  const [show, setShow] = useState(false);
  return (
    <>
      <button
        aria-haspopup="dialog"
        onClick={() => {
          setShow(true);
          modal.current?.showModal();
        }}
      >
        <Icon /> {label}
      </button>
      <dialog
        className="demo"
        aria-label={projects[id].name + " demo"}
        ref={modal}
        onClose={() => setShow(false)}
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
        <div className="sample">
          <b>
            <Icon />
            {projects[id].name}
          </b>
          {show && <View />}
        </div>
      </dialog>
    </>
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
