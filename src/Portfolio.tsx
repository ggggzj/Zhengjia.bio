import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  CornerDownLeft,
  Moon,
  Sun,
} from "lucide-react";
import {
  projects,
  internships,
  profile,
  skills,
  type Project,
  type Internship,
} from "./content";
import {
  isProject,
  isInternship,
  pageFromHash,
  parseCommand,
  promptFor,
  type Page,
  type Command,
} from "./commands";
import { Demo, Gallery } from "./Showcase";
import WindowIcon from "./Window";
import Glass from "./Glass";

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);
  const address = useRef<HTMLAnchorElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      if (address.current)
        window.getSelection()?.selectAllChildren(address.current);
    }
  }
  return (
    <>
      <h2>Get in touch</h2>
      <div className="email">
        <a ref={address} href={"mailto:" + profile.email}>
          {profile.email}
        </a>
        <button
          type="button"
          aria-label={copied ? "Email copied" : "Copy email"}
          onClick={copy}
        >
          {copied ? <Check /> : <Copy />}
        </button>
        <span role="status">{copied && "Copied"}</span>
      </div>
      <div className="links">
        <External href={profile.linkedin}>LinkedIn</External>
        <External href={profile.github}>GitHub</External>
        <External href={profile.scholar}>Google Scholar</External>
      </div>
    </>
  );
}

function DirectoryRow({
  id,
  name,
  description,
  highlight,
}: {
  id: Page;
  name: string;
  description: string;
  highlight: string;
}) {
  return (
    <a
      className="row"
      href={"#" + id}
      aria-label={name}
      aria-describedby={id + "-info " + id + "-result"}
    >
      <strong>{name}/</strong>
      <span id={id + "-info"}>{description}</span>
      <span id={id + "-result"} className="result">
        {highlight}
      </span>
      <ChevronRight aria-hidden="true" />
    </a>
  );
}

function Directory({
  section,
  featured = false,
}: {
  section: "experience" | "projects";
  featured?: boolean;
}) {
  const jobs = section === "experience";
  const entries = Object.entries(jobs ? internships : projects);
  const visible = featured ? entries.slice(0, jobs ? 2 : 3) : entries;
  return (
    <nav aria-label={jobs ? "Experience" : "Projects"}>
      {featured && (
        <div className="heading">
          <div className="prompt">
            <Prefix />
            {promptFor(section)}
          </div>
          <a
            className="back"
            href={"#" + section}
            aria-label={"View all " + section}
          >
            View all ({entries.length}) →
          </a>
        </div>
      )}
      {visible.map(([id, item]) => (
        <DirectoryRow
          key={id}
          id={id as Project | Internship}
          name={item.name}
          description={"role" in item ? item.role : item.tagline}
          highlight={item.highlight}
        />
      ))}
    </nav>
  );
}

function SponsorshipEvaluation() {
  return (
    <section className="decision" aria-labelledby="decision-title">
      <h2 id="decision-title">Why I chose rules over an LLM</h2>
      <p>
        A false warning could make someone skip a job they qualify for. I chose
        the rules because they raised fewer false alarms, even though they
        missed more restrictions.
      </p>
      <table className="benchmark">
        <caption>268 hand-labeled development examples</caption>
        <thead>
          <tr>
            <th scope="col">Method</th>
            <th scope="col">False warnings</th>
            <th scope="col">Missed restrictions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Rules</th>
            <td>2</td>
            <td>11</td>
          </tr>
          <tr>
            <th scope="row">Qwen 2.5 7B</th>
            <td>16</td>
            <td>1</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}

function Notes({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <details>
      <summary>{title}</summary>
      <ul>
        {items.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </details>
  );
}

function ProjectView({ id }: { id: Project }) {
  const project = projects[id];
  return (
    <>
      <h2>{project.name}</h2>
      <p>{project.summary}</p>
      <p className="meta">{project.stack}</p>
      <div className="links">
        {Object.entries(project.links).map(([label, url]) => (
          <External key={label} href={url}>
            {label}
          </External>
        ))}
        {id !== "tipplers" && id !== "trojanwalk" && <Demo id={id} />}
        {id !== "coffeecompass" && id !== "compression" && <Gallery id={id} />}
      </div>
      {id === "bingocareer" && <SponsorshipEvaluation />}
      {id === "compression" && (
        <table className="benchmark compression">
          <caption>100 images · ~20 KB per compressed file</caption>
          <thead>
            <tr>
              <th>Metric</th>
              <th>JPEG</th>
              <th>Our pipeline</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">SSIM ↑</th>
              <td>0.51</td>
              <td>0.63</td>
            </tr>
            <tr>
              <th scope="row">LPIPS ↓</th>
              <td>0.41</td>
              <td>0.36</td>
            </tr>
          </tbody>
        </table>
      )}
      <Notes title="How I built it" items={project.notes} />
    </>
  );
}

function InternshipView({ id }: { id: Internship }) {
  const job = internships[id];
  return (
    <>
      <h2>{"company" in job ? job.company : job.name}</h2>
      <p className="meta">
        {job.role} · {job.location} · {job.date}
      </p>
      <p>{job.summary}</p>
      <Notes title="Engineering notes" items={job.notes} />
      {"url" in job && (
        <div className="links">
          <External href={job.url}>{job.name}</External>
        </div>
      )}
    </>
  );
}

function Skills() {
  return (
    <dl className="skills" aria-label="Technical skills">
      {Object.entries(skills).map(([area, tools]) => (
        <div key={area}>
          <dt>{area}</dt>
          <dd>{tools.join(" · ")}</dd>
        </div>
      ))}
    </dl>
  );
}

function Content({ page, run }: { page: Page; run: (cmd: Command) => void }) {
  if (isProject(page)) return <ProjectView id={page} />;
  if (isInternship(page)) return <InternshipView id={page} />;
  switch (page) {
    case "home":
      return (
        <>
          <Directory section="experience" featured />
          <Directory section="projects" featured />
        </>
      );
    case "projects":
    case "experience":
      return <Directory section={page} />;
    case "about":
    case "skills":
      return (
        <>
          {page === "about" && (
            <div className="intro">
              <p>
                I build search tools with React, Python and PostgreSQL. I built{" "}
                <a href="#bingocareer">BingoCareer</a> from the data pipeline to
                the Chrome extension. Over 120 people have used it to check
                employers’ H-1B filing histories across four job boards.
              </p>
              <p>
                At <a href="#genseeai">GenseeAI</a>, I built an LLM pipeline to
                spot AI launches among 30,000 Hacker News posts. At{" "}
                <a href="#solaview">SolaView</a>, I changed how the Flutter app
                loads maps at startup and cut redundant requests by 50%.
              </p>
              <div className="prompt">
                <Prefix />
                {promptFor("skills")}
              </div>
            </div>
          )}
          <Skills />
          <div className="links">
            {page === "skills" && <a href="#about">about me</a>}
            <a href="#education">education</a>
            <a href="#research">research</a>
            <a href="#now">now</a>
            <a href="#help">all commands</a>
          </div>
        </>
      );
    case "education":
      return (
        <>
          <h2>University of Southern California</h2>
          <p>MS in Computer Science · Los Angeles</p>
          <p className="meta">Jan 2024 – Dec 2026</p>
          <h2>Beijing University of Civil Engineering and Architecture</h2>
          <p>
            Bachelor’s in Building Electrical Engineering and
            Intellectualization
          </p>
          <p className="meta">Sep 2019 – Jun 2023</p>
          <div className="links">
            <a href="#research">Research &amp; earlier projects →</a>
          </div>
        </>
      );
    case "research":
      return (
        <>
          <h2>From buildings to computer vision</h2>
          <p>
            I worked on building information modeling in Beijing. At USC, I
            explored how to preserve the most important parts of an image during
            compression.
          </p>
          <div className="links">
            <a href="#compression">Image compression results →</a>
          </div>
          <Notes
            title="Buildings, robotics & earlier work"
            items={[
              "I used Unity and Vuforia to overlay 3D pipes on printed building plans for maintenance teams.",
              "I programmed a robot to recognize colored blocks and guide its arm to pick them up.",
              "I built an Arduino controller to open and close a window from a phone, a remote or a button.",
              "I grouped 2,240 customer profiles into five clusters using K-means.",
            ]}
          />
          <div className="links">
            <External href={profile.scholar}>Google Scholar</External>
          </div>
        </>
      );
    case "now":
      return (
        <>
          <h2>Making job search less ambiguous</h2>
          <p>
            I’m working on BingoCareer. One question I keep coming back to is
            when a job search tool should give an answer and when it should
            simply show the source text.
          </p>
          <div className="links">
            <a href="#bingocareer">BingoCareer →</a>
            <a href="#experience">Experience →</a>
          </div>
        </>
      );
    case "contact":
      return <Contact />;
    case "resume":
      return (
        <>
          <nav aria-label="Choose a résumé" className="resumes">
            <External href={profile.aiResume}>
              <strong>AI Engineer</strong>
              <span>Model evaluation, retrieval &amp; vision</span>
              <small>PDF</small>
            </External>
            <External href={profile.sdeResume}>
              <strong>Software Engineer</strong>
              <span>Backend, data pipelines &amp; mobile</span>
              <small>PDF</small>
            </External>
          </nav>
        </>
      );
    case "help":
      return (
        <>
          <h2>Commands</h2>
          <p>
            Click a command or type a project name. Use ↑ and ↓ for your
            history. Press Esc to go home.
          </p>
          <div className="links commands">
            {[
              "home",
              "projects",
              "experience",
              "about",
              "skills",
              "education",
              "research",
              "now",
              "contact",
              "resume",
            ].map((cmd) => (
              <a key={cmd} href={"#" + cmd}>
                {cmd}
              </a>
            ))}
            <button onClick={() => run("theme")}>theme</button>
            <button onClick={() => run("clear")}>clear</button>
          </div>
        </>
      );
    default:
      return null;
  }
}

function Prefix() {
  return (
    <span aria-hidden="true" className="prefix">
      <b>~</b>%
    </span>
  );
}

function CommandLine({
  run,
  empty,
}: {
  run: (cmd: Command) => void;
  empty: boolean;
}) {
  const [error, setError] = useState(false);
  useEffect(() => {
    const reset = () => {
      setError(false);
      if (field.current) field.current.value = "";
    };
    window.addEventListener("hashchange", reset);
    return () => window.removeEventListener("hashchange", reset);
  }, []);
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const field = useRef<HTMLInputElement>(null);
  return (
    <>
      <form
        className="command"
        onSubmit={(e) => {
          e.preventDefault();
          const input = field.current!;
          const raw = input.value.trim();
          if (raw) history.current = [...history.current.slice(-29), raw];
          cursor.current = history.current.length;
          const cmd = parseCommand(raw);
          setError(!cmd);
          if (!cmd) {
            input.select();
            return;
          }
          input.value = "";
          run(cmd);
        }}
      >
        <Prefix />
        <label className="field">
          <input
            type="text"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            autoComplete="off"
            maxLength={100}
            enterKeyHint="go"
            ref={field}
            aria-label="Portfolio command"
            placeholder="Command"
            onChange={() => setError(false)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Escape") {
                e.currentTarget.value = "";
                setError(false);
              }
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                setError(false);
                cursor.current = Math.max(
                  0,
                  Math.min(
                    history.current.length,
                    cursor.current + (e.key === "ArrowUp" ? -1 : 1),
                  ),
                );
                e.currentTarget.value = history.current[cursor.current] || "";
              }
            }}
          />
          <span aria-hidden="true" className="hint">
            {empty ? "Type home to return" : "Type help or click a link"}
          </span>
        </label>
        <button className="send" type="submit" aria-label="Run command">
          <CornerDownLeft />
        </button>
      </form>
      {error && (
        <p className="error" role="status">
          Unknown command. Try{" "}
          <a href="#help" onClick={() => setError(false)}>
            help
          </a>
          .
        </p>
      )}
    </>
  );
}

function preferredDark() {
  try {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved) return saved === "dark";
  } catch {}
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

export default function Portfolio() {
  const [page, setPage] = useState(pageFromHash);
  const [dark, setDark] = useState(preferredDark);
  const parent = isInternship(page)
    ? "experience"
    : isProject(page)
      ? "projects"
      : "home";
  function run(cmd: Command) {
    if (cmd === "theme" || cmd === "dark" || cmd === "light") {
      const next = cmd === "theme" ? !dark : cmd === "dark";
      setDark(next);
      try {
        localStorage.setItem("portfolio-theme", next ? "dark" : "light");
      } catch {}
      return;
    }
    window.location.hash = cmd === "back" ? parent : cmd;
  }
  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    const escape = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" &&
        !e.isComposing &&
        !document.querySelector("dialog[open]")
      )
        window.location.hash = "home";
    };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  useEffect(() => {
    const title = isProject(page)
      ? projects[page].name
      : isInternship(page)
        ? internships[page].name
        : page;
    document.title =
      (page === "home" ? "" : title + " · ") +
      `${profile.name} — Software Engineer`;
  }, [page]);
  return (
    <main className={dark ? "desktop dark" : "desktop"}>
      <Glass>
        <header>
          <div className="lights" aria-hidden="true">
            <b />
            <b />
            <b />
          </div>
          <a href="#home" className="title" aria-label={`${profile.name} home`}>
            <svg width="17" height="15" viewBox="0 0 20 16" aria-hidden="true">
              <defs>
                <linearGradient id="folder" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#93d7ff" />
                  <stop offset="1" stopColor="#4b9fe4" />
                </linearGradient>
              </defs>
              <path
                d="M1 4V2.5Q1 1 2.5 1H7L9 3H17.5Q19 3 19 4.5V13H1Z"
                fill="#4494db"
              />
              <rect
                x="1"
                y="4"
                width="18"
                height="11"
                rx="1.8"
                fill="url(#folder)"
              />
            </svg>
            {profile.username} — zsh
          </a>
          <button
            className="theme"
            onClick={() => run("theme")}
            aria-label={dark ? "Use light glass" : "Use dark glass"}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </header>
        <div className={page === "home" ? "body home" : "body"}>
          {page !== "clear" && (
            <>
              <div className="prompt">
                <Prefix />
                whoami
              </div>
              <div className="hero">
                <h1>{profile.name}</h1>
                <p className="role">
                  Software Engineer<span>Full-Stack &amp; Applied AI</span>
                </p>
                <p className="bio">
                  USC MSCS ’26 · Los Angeles, CA
                  {page === "home" && (
                    <span className="availability">
                      Seeking 2027 full-time roles
                    </span>
                  )}
                </p>
                {page === "home" && (
                  <a className="core-stack" href="#about">
                    <span>
                      Python · TypeScript · React
                      <span className="stack-tools">FastAPI · PostgreSQL</span>
                    </span>
                    <ChevronRight aria-hidden="true" />
                  </a>
                )}
                <a
                  className="window"
                  href={page === "about" ? "#home" : "#about"}
                  aria-label={
                    page === "about" ? "Return home" : "Open my story"
                  }
                  aria-current={page === "about" ? "page" : undefined}
                >
                  <WindowIcon />
                </a>
              </div>
            </>
          )}
          <section
            className="output"
            aria-live="polite"
            aria-label="Command output"
          >
            {page !== "clear" && page !== "home" && (
              <div className="heading">
                <div className="prompt">
                  <Prefix />
                  {promptFor(page)}
                </div>
                <a
                  className="back"
                  href={"#" + parent}
                  aria-label={"Back to " + parent}
                >
                  ← <span>{parent}</span>
                </a>
              </div>
            )}
            <Content key={page} page={page} run={run} />
          </section>
          <CommandLine run={run} empty={page === "clear"} />
        </div>
        <footer>
          {["experience", "about", "contact"].map((link) => (
            <a
              key={link}
              href={"#" + link}
              aria-current={
                page === link || parent === link ? "page" : undefined
              }
            >
              {link}
            </a>
          ))}
          <a
            className="resume"
            href="#resume"
            aria-current={page === "resume" ? "page" : undefined}
          >
            Résumé
            <ChevronRight aria-hidden="true" />
          </a>
          <External href={profile.github}>GitHub</External>
        </footer>
      </Glass>
    </main>
  );
}
