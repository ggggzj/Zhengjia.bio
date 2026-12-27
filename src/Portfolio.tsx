import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Download,
  Plus,
  GraduationCap,
} from "lucide-react";
import Knot from "./Knot";
const LINKS = {
  email: "mailto:zguo7940@usc.edu",
  phone: "tel:+13236986485",
  linkedin: "https://www.linkedin.com/in/zhengjiaguo/",
  github: "https://github.com/ggggzj",
  scholar: "https://scholar.google.com/citations?user=7hLJq8UAAAAJ",
};
const experiences = [
  {
    role: "Software Engineer Intern",
    company: "SolaView",
    location: "Toronto, Canada",
    period: "Aug 2026 – Present",
    current: true,
    tech: ["Flutter", "Supabase", "PostgreSQL", "iOS", "Android"],
    bullets: [
      "Shipped features and fixes to a bilingual Flutter and Supabase app for finding courts, organizing games, and trading gear",
      "Optimized Flutter map cold-start by deferring tile loads until remote config resolved, cutting redundant requests 50%",
      "Diagnosed a silent CDN failure serving corrupt map tiles behind HTTP 200, then blocked recurrence with a regression test",
      "Prevented an insecure Flutter Web release in code review by finding Supabase JWT session restore on anonymous pages",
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
      "Postgres",
      "SQLite",
      "Claude API",
      "Gemini",
      "JSON Schema",
    ],
    bullets: [
      "Built two nightly LLM pipelines in Python, SQLAlchemy, Postgres and SQLite that triage Hacker News and attribute GitHub traffic",
      "Cut projected LLM cost from $120 to $11 /month by replacing a 400-items/day design estimate with 121 hours of measured traffic",
      "Made provider swaps a config change by putting Claude and Gemini behind one Python interface with a shared JSON Schema",
      "Caught a free model asserting a sharp increase from an empty baseline by replaying stored prompts, keeping Claude in production",
      "Recovered a launched archive dying at exit 126 before any logging ran, restoring collection to 28 straight nights, zero failures",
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

const currentProject = {
  title: "BingoCareer — H-1B Job Search Platform",
  subtitle: "Mar 2026 – Present",
  tagline: "Chrome Extension · Web App · Backend",
  description:
    "A visa-sponsorship job platform built across a Manifest V3 Chrome extension, a React web app, and a FastAPI backend — all reading from one Postgres dataset distilled from raw DOL filings, so every sponsorship badge traces back to a real employer record.",
  link: "https://chromewebstore.google.com/detail/h1b-checker-for-linkedin/fjlefpeahmeahjbadnnogdnailahdafe",
  linkLabel: "Chrome Web Store",
  tech: [
    "Chrome Extension (MV3)",
    "React",
    "FastAPI",
    "PostgreSQL",
    "pandas",
    "Vercel",
    "Ollama",
  ],
  features: [
    "Built a visa-sponsorship job platform across a Chrome extension, a React web app, a FastAPI backend, all on one Postgres dataset",
    "Shipped a Manifest V3 Chrome extension that flags visa-sponsorship history across 4 job boards, reaching 70+ users",
    "Built the employer lookup behind every badge in pandas and PostgreSQL, turning 555 MB of DOL Excel into 72K queryable records",
    "Validated a Python rule-based denial classifier at F1 0.95 on a held-out set, scored once after six rounds on a separate dev split",
    "Benchmarked local Ollama 7B and 14B models against those Python rules on one eval set, and kept the rules after both only tied on F1",
    "Cut false sponsorship-denial flags from 694 to 153 across 8,607 live postings by adding regex exceptions for ATS legal boilerplate",
    "Shipped a React job feed on Vercel crawling 43 ATS boards on a schedule, with each employer’s H-1B filing count per posting",
  ],
};

const featuredProjects = [
  {
    title: "CoffeeCompass",
    subtitle: "RAG Search Application",
    date: "Feb 2026 – May 2026",
    description:
      "Bilingual semantic search over coffee shops: an LLM slot-extractor turns a free-form query into a typed filter schema, then pgvector ANN search and SQL filters run together behind FastAPI.",
    tech: ["FastAPI", "pgvector", "PostgreSQL", "gpt-4o-mini", "HNSW", "k6"],
    highlights: [
      "Served RAG search over 100+ venues at p95 under 250 ms by pairing pgvector ANN search with SQL filters in FastAPI",
      "Ingested 100 shops in under 10 minutes for under $0.50 with a Places API, gpt-4o-mini extraction, and UPSERT pipeline",
      "Cut prompt-tag errors 80% with an LLM slot-extractor parsing English and Chinese queries into a typed filter schema",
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
    date: currentProject.subtitle,
    text: "I built a Chrome extension that shows H-1B filing history on LinkedIn, Indeed, Dice and Glassdoor. Each badge links a job listing to employer records from the U.S. Department of Labor.",
    link: currentProject.link,
    label: "Chrome Web Store",
    tech: ["React", "FastAPI", "PostgreSQL", "pandas"],
    details: [
      "I converted 555 MB of spreadsheets into 72,000 searchable records for the extension and web app.",
      "Job boards often include standard legal text. My classifier mistook some of that text for a refusal to sponsor. I added exceptions that reduced false flags from 694 to 153 across 8,607 postings.",
      "The Python rules scored 0.95 F1 on a held-out test set. Two local language models matched the rules in a separate comparison, so I kept the simpler classifier.",
    ],
  },
  {
    name: "CoffeeCompass",
    type: "AI search · Solo project",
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
const results = [
  ["70+", "Chrome extension users", "BingoCareer", "#bingocareer"],
  ["78%", "Fewer false sponsorship flags", "BingoCareer", "#bingocareer"],
  ["50%", "Fewer redundant map requests", "SolaView", "#experience"],
  ["28", "Consecutive nights without failure", "GenseeAI", "#genseeai"],
];
const summaries = [
  "I cut redundant map requests by 50% by waiting for remote settings before loading tiles. I also traced broken map images to a CDN that returned a success code for corrupt files and added a regression test.",
  "I built two nightly pipelines to review Hacker News posts and track GitHub traffic. After measuring 121 hours of traffic, I revised the monthly model cost estimate from $120 to $11. I fixed a startup failure and verified 28 consecutive nights of data collection.",
  "I automated daily log cleanup in Python, cutting manual processing time by 60%. A weekly reporting script saved the product and engineering teams four hours each week.",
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
            ZG<span>.</span>
          </a>
          <nav className={open ? "open" : ""} onClick={() => toggle(false)}>
            {["Projects", "Experience", "Education", "Contact"].map((n) => (
              <a key={n} href={"#" + n.toLowerCase()}>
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
          <div className="intro">
            <div className="eyebrow">
              <i />
              Software Engineer &amp; AI Engineer
            </div>
            <h1>
              Zhengjia Guo<span>.</span>
            </h1>
            <p>
              I build search tools and AI systems. My latest project helps job
              seekers check an employer’s H-1B history without leaving the job
              listing.
            </p>
            <div className="school">
              <GraduationCap />
              MS in Computer Science · USC · Dec 2026
            </div>
            <div className="actions">
              <a className="primary" href="#projects">
                View projects <ArrowDown />
              </a>
              <Social />
            </div>
          </div>
          <Knot />
        </div>
        <div className="stats">
          {results.map(([value, label, company, link]) => (
            <a key={value} href={link}>
              <strong>{value}</strong>
              {label}
              <small>
                {company}
                <ArrowUpRight />
              </small>
            </a>
          ))}
        </div>
        <section id="projects">
          <h2>Selected projects</h2>
          <div className="grid">
            {projects.map((p, i) => (
              <article key={p.name} id={i === 0 ? "bingocareer" : undefined}>
                <small>{p.type}</small>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                {i === 0 && (
                  <p>
                    Across 8,607 listings, I reduced false sponsorship denials
                    from 694 to 153.
                  </p>
                )}
                <div className="tech">{p.tech.join("  ·  ")}</div>
                {p.link && (
                  <a href={p.link}>
                    {p.label}
                    <ArrowUpRight />
                  </a>
                )}
                <More items={p.details} />
              </article>
            ))}
          </div>
          <More
            label="Earlier projects"
            items={earlierProjects.map((p) => p.title + " — " + p.description)}
          />
        </section>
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
                    [
                      [0, 3, 4, 5],
                      [2, 3, 5],
                      [1, 3],
                    ][i].includes(j),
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
