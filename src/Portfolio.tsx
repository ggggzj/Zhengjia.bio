import { useState } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Download,
  Plus,
} from "lucide-react";
import Showcase, { Cat } from "./Showcase";
const LINKS = {
  email: "mailto:zguo7940@usc.edu",
  linkedin: "https://www.linkedin.com/in/zhengjiaguo/",
  github: "https://github.com/ggggzj",
  scholar: "https://scholar.google.com/citations?user=7hLJq8UAAAAJ",
};
const experiences = [
  {
    role: "Software Engineer Intern",
    company: "SolaView",
    location: "Toronto, Canada (remote)",
    period: "Aug 2026 – Present",
    current: true,
    tech: ["Flutter", "Supabase", "PostgreSQL", "iOS", "Android"],
    bullets: [
      "Shipped features and fixes to a bilingual Flutter and Supabase app for finding courts, organizing games, and trading gear",
      "Optimized Flutter map cold-start by deferring tile loads until remote config resolved, cutting redundant requests 50%",
      "I blocked a web release after finding two access-control issues in code review, including 11 write actions available to signed-out users.",
      "Refactored duplicated auth and loading logic into one reusable Flutter widget, shipping a global create action on iOS and Android",
      "Shipped Frisbee as a new sport end to end with an additive PostgreSQL migration, adding no table, RPC, or type change",
    ],
  },
  {
    role: "AI Engineer Intern",
    company: "GenseeAI",
    location: "Los Angeles, CA",
    period: "May 2026 – Aug 2026",
    current: false,
    tech: [
      "Python",
      "SQLAlchemy",
      "SQLite",
      "Claude API",
      "Gemini",
      "JSON Schema",
    ],
    bullets: [
      "I calibrated an LLM judge on 367 examples using Hacker News scores as proxy labels.",
      "Made provider swaps a config change by putting Claude and Gemini behind one Python interface with a shared JSON Schema",
      "I replayed three prompts to evaluate GLM. It reported an increase in every case despite missing baseline data, so I kept Claude in production.",
      "Kept LLM mistakes reversible by letting the model write only the judgment layer, above raw API facts and pure Python transforms",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Holiday Sunshine Global Travel Service",
    location: "Beijing, China",
    period: "Aug 2022 – Sep 2022",
    current: false,
    tech: ["Python", "Data Pipelines", "Automation"],
    bullets: [
      "Reduced manual log processing time by 60% with a Python script that cleaned and organized daily user logs",
      "Lowered processing errors 15% with reusable data-loading and error-handling utilities for an internal tool",
      "Saved 4 hours per week for product and engineering staff with an automated weekly reporting script",
      "Accelerated the end-to-end pipeline 25% by tracing and fixing broken parsing logic in the existing workflow",
    ],
  },
];

const featuredProjects = [
  {
    title: "CoffeeCompass",
    subtitle: "RAG Search Application",
    date: "Feb 2025 – May 2025",
    description:
      "Bilingual semantic search over coffee shops: an LLM slot-extractor turns a free-form query into a typed filter schema, then pgvector ANN search and SQL filters run together behind FastAPI.",
    tech: ["FastAPI", "pgvector", "PostgreSQL", "gpt-4o-mini", "HNSW", "k6"],
    highlights: [
      "Served RAG search over 100+ venues at p95 under 250 ms by pairing pgvector ANN search with SQL filters in FastAPI",
      "Ingested 100 shops in under 10 minutes for under $0.50 with a Places API, gpt-4o-mini extraction, and UPSERT pipeline",
      "I fixed an agent retry loop by changing the prompt and limiting tool calls. A regression test confirmed that searches fell from seven to one per turn.",
      "Reduced p95 latency 30% with an HNSW index, LRU-cached slot outputs, and batched embeddings, verified by a k6 load test",
    ],
  },
  {
    title: "Semantic-Aware Image Compression & Restoration",
    subtitle: "Deep Learning Pipeline",
    date: "Feb 2025 – May 2025",
    description:
      "A compression pipeline that scores which regions of an image actually matter, spends bits there, and restores the rest with diffusion-based super-resolution.",
    tech: ["SegFormer", "InstructBLIP", "GPT-4o", "SUPIR", "PyTorch"],
    highlights: [
      "Cut bitrate up to 99.5% (4 MB to 20 KB) with a SegFormer, InstructBLIP, and GPT-4o pipeline scoring region importance",
      "Beat a JPEG baseline at equal file size on 100 images, cutting LPIPS 0.41 to 0.36 and raising SSIM 0.51 to 0.63",
      "Cut rating inconsistency with schema-driven GPT-4o prompts, and restored detail with SUPIR diffusion-based restoration",
    ],
  },
  {
    title: "Tipplers — Interactive Cocktail Map for LA",
    subtitle: "Side Project · Live Beta",
    date: "2025",
    link: "https://ggggzj.github.io/Tipplers-Cocktail-Map/",
    description:
      "An interactive web app for exploring Los Angeles's cocktail scene — secret speakeasies to rooftop lounges — on one map-driven, filterable experience.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Google Maps API"],
    highlights: [
      "Interactive map with custom markers and real-time open hours",
      "Smart filtering by price, rating, atmosphere, and cocktail type",
      "Personalized recommendations and a saved-favorites system",
      "Responsive design across desktop and mobile",
    ],
  },
];

const earlierProjects = [
  {
    title: "Customer Segmentation & Classification",
    date: "Feb 2025",
    description:
      "Customer personality analysis on a marketing dataset (2,240 entries × 28 features), covering segmentation and education-level prediction.",
    tech: ["Python", "K-Means", "KNN", "PCA"],
    highlights: [
      "PCA for dimensionality reduction (28 → 2 components)",
      "K-Means clustering into 5 groups (silhouette 0.62)",
      "KNN education classifier at 82% accuracy",
    ],
  },
  {
    title: "Collaborative BIM & AR Building Maintenance",
    date: "Jan 2023 – May 2025",
    description:
      "AR-integrated facility maintenance system built as an undergraduate thesis, targeting blueprint management and spatial visualization.",
    tech: ["Unity3D", "Vuforia SDK", "C#", "AR"],
    highlights: [
      "Real-time 2D blueprint recognition",
      "Overlaid 3D pipeline models for visualization",
      "Mobile camera integration for on-site operations",
    ],
  },
  {
    title: "Intelligent Robotics for Warehouse Logistics",
    date: "Mar 2022 – Sep 2022",
    description:
      "An intelligent logistics robot that automates block transportation in a warehouse simulation.",
    tech: ["Python", "C", "LAB color space", "Computer Vision"],
    highlights: [
      "100% block recognition accuracy",
      "90% precision on grasping tasks",
      "Awarded First Prize for project excellence",
    ],
  },
  {
    title: "Intelligent Control for Smart Ventilation",
    date: "Apr 2021 – Sep 2021",
    description:
      "An intelligent ventilation system with automated control mechanisms for energy efficiency.",
    tech: ["Arduino", "C", "IoT", "Sensors"],
    highlights: [
      "Under 1s response latency",
      "Multi-input control for adaptive regulation",
      "Awarded First Prize for innovation",
    ],
  },
];

const projects = [
  {
    name: "BingoCareer",
    type: "Chrome extension · Full stack",
    date: "Mar 2026 – Present",
    text: "I built a Chrome extension that shows H-1B filing history on LinkedIn, Indeed, Dice and Glassdoor. Each badge links a job listing to employer records from the U.S. Department of Labor.",
    link: "https://chromewebstore.google.com/detail/h1b-checker-for-linkedin/fjlefpeahmeahjbadnnogdnailahdafe",
    label: "Chrome Web Store",
    tech: ["React", "FastAPI", "PostgreSQL", "openpyxl"],
    details: [
      "I used openpyxl to turn 555 MB of filings into 72,000 PostgreSQL records. The extension and React app share a FastAPI backend.",
      "I deployed a job feed that pairs listings from 43 job boards with employer filing counts.",
      "On 268 labeled postings, my rules matched the 0.95 F1 score of both 7B and 14B models in Ollama. The rules also had higher precision.",
    ],
  },
  {
    name: "CoffeeCompass",
    type: "RAG search · Conversational agent",
    date: featuredProjects[0].date,
    text: "I built a search engine for 100+ coffee shops around USC. It turns requests in English or Chinese into filters and ranks matches by meaning. In load tests, 95% of searches took less than 250 ms.",
    link: LINKS.github + "/Coffee-Compass",
    label: "Source code",
    tech: featuredProjects[0].tech,
    details: featuredProjects[0].highlights.slice(1),
  },
  {
    name: "Image compression & restoration",
    type: "Computer vision",
    date: featuredProjects[1].date,
    text: "I built a pipeline that preserves detail in the most important parts of an image. At the same file size as JPEG, it improved structural similarity from 0.51 to 0.63 across 100 images.",
    tech: featuredProjects[1].tech,
    details: featuredProjects[1].highlights,
  },
  {
    name: "Tipplers",
    type: "Interactive map",
    date: "2025",
    text: "I built a map of Los Angeles cocktail bars. Visitors can filter by price, atmosphere and opening hours, then save their favorite spots.",
    link: featuredProjects[2].link,
    label: "Live map",
    tech: featuredProjects[2].tech,
    details: featuredProjects[2].highlights,
  },
];
const summaries = [
  "I cut redundant map requests by 50% by waiting for remote settings before loading tiles. When the app showed watermarked maps despite successful HTTP responses, I traced the issue to a missing API key. I fixed the tile URL and restored maps on iOS, Android and web. I added a regression test.",
  "I built two Python pipelines that tracked 30,000 Hacker News posts and 1.16 million ranking snapshots over 33 nights. One flagged AI announcements. The other traced GitHub traffic to referring posts. After I fixed a permissions error, data collection ran for 29 consecutive nights.",
  "I automated daily log cleanup in Python, cutting manual processing time by about 60%. A weekly reporting script saved the product and engineering teams about four hours each week.",
];
function More({
  items,
  label = "Engineering details",
}: {
  items: string[];
  label?: string;
}) {
  return (
    <details>
      <summary>
        {label}
        <Plus size={16} />
      </summary>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </details>
  );
}
function Social() {
  return (
    <>
      <a href={LINKS.github}>
        <Github />
        GitHub
      </a>
      <a href={LINKS.linkedin}>
        <Linkedin />
        LinkedIn
      </a>
    </>
  );
}
export default function Portfolio() {
  const [open, toggle] = useState(false);
  return (
    <div id="top">
      <header>
        <div className="wrap bar">
          <a className="logo" href="#top" aria-label="Zhengjia Guo home">
            <Cat />
          </a>
          <nav className={open ? "open" : ""} onClick={() => toggle(false)}>
            {["Work", "Experience", "Education", "Contact"].map((n) => (
              <a
                key={n}
                href={"#" + (n === "Work" ? "projects" : n.toLowerCase())}
              >
                {n}
              </a>
            ))}
          </nav>
          <a
            className="resume"
            href={process.env.PUBLIC_URL + "/Zhengjia-Guo.pdf"}
            target="_blank"
            rel="noreferrer"
          >
            Résumé <Download />
          </a>
          <button
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main className="wrap">
        <div className="hero">
          <div>
            <h1>
              Zhengjia{" "}
              <em>
                Guo
                <svg aria-hidden="true" viewBox="0 0 190 22">
                  <path
                    d="M4 16 Q80 -1 185 6 Q104 6 51 18"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength="1"
                  />
                </svg>
              </em>
            </h1>
            <div className="actions">
              <Social />
              <a href={LINKS.email}>
                <Mail />
                Email me
              </a>
            </div>
          </div>
          <div className="bio">
            <b>Software engineer · Applied AI</b>
            <p>
              I build search tools, from a job board for international students
              to a café finder around USC.
            </p>
            <small>MS Computer Science · USC · Dec 2026</small>
          </div>
        </div>
        <Showcase items={[projects[0], projects[1], projects[3]]} />
        <div className="archive">
          <More
            label="Image compression & restoration"
            items={[projects[2].text, ...projects[2].details]}
          />
          <More
            label="Earlier projects"
            items={earlierProjects.map((p) => p.title + " — " + p.description)}
          />
        </div>
        <section id="experience">
          <h2>Experience</h2>
          {experiences.map((e, i) => (
            <div
              className="row"
              key={e.company}
              id={i === 1 ? "genseeai" : undefined}
            >
              <div>
                <h3>{e.company}</h3>
                <small>
                  {e.period} · {e.location}
                </small>
              </div>
              <div>
                <b>{e.role}</b>
                <p>{summaries[i]}</p>
                <div className="tech">{e.tech.join(" · ")}</div>
                <More
                  items={e.bullets.filter((_, j) =>
                    [[0, 2, 3, 4], [0, 1, 2, 3], [1]][i].includes(j),
                  )}
                />
              </div>
            </div>
          ))}
        </section>
        <section id="education">
          <h2>Education</h2>
          <div className="row">
            <div>
              <h3>University of Southern California</h3>
              <small>Jan 2024 – Dec 2026 · Los Angeles, CA</small>
            </div>
            <div>
              <b>Master of Science in Computer Science</b>
              <p>
                Algorithms, operating systems, computer networks, databases, web
                technologies and deep learning.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <h2>Get in touch</h2>
          <div className="actions">
            <a href={LINKS.email}>
              <Mail />
              zguo7940@usc.edu
            </a>
            <Social />
            <a href={LINKS.scholar}>
              Google Scholar
              <ArrowUpRight />
            </a>
            <a href="#top">
              Back to top
              <ArrowUp />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
