import { useState } from "react";
import { ArrowUpRight, ChevronDown, Copy, Check } from "lucide-react";
import Showcase from "./Showcase";
const jobs = [
  {
    company: "SolaView",
    role: "Software Engineer Intern",
    date: "Aug 2026 – Present",
    summary:
      "I cut redundant map requests by 50% by waiting for the app’s settings before loading map tiles in Flutter.",
    notes: [
      "I traced watermarked map tiles to a missing API key, even though the server returned HTTP 200. I fixed the URL and added a regression test.",
      "During code review I caught two access-control issues before a web release, including 11 write actions available to signed-out users.",
      "I built a reusable authentication and loading widget for the Create button on iOS and Android.",
    ],
  },
  {
    company: "GenseeAI",
    role: "AI Engineer Intern",
    date: "May – Aug 2026",
    summary:
      "My Python pipelines tracked 30,000 Hacker News posts and 1.16 million ranking snapshots over 33 nights. They flagged AI announcements and traced GitHub traffic to referring posts.",
    notes: [
      "I fixed a permissions error that prevented the nightly job from logging failures. Collection then ran for 29 consecutive nights.",
      "I calibrated a model on 367 examples, using Hacker News scores as proxy labels.",
      "I replayed three prompts to compare GLM with Claude. GLM reported increases even when baseline data was missing, so I kept Claude in production.",
    ],
  },
  {
    company: "Holiday Sunshine Global Travel Service",
    role: "Software Engineering Intern",
    date: "Aug – Sep 2022",
    summary:
      "I automated daily log cleanup in Python, cutting manual processing time by about 60%. Weekly reports saved the team about four hours a week.",
    notes: [
      "I fixed a parsing bug and added shared data-loading and error-handling utilities, reducing processing errors by 15%.",
    ],
  },
];
const email = "zguo7940@usc.edu";
function Contact() {
  const [copied, set] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set(true);
      setTimeout(() => set(false), 1800);
    } catch {
      window.location.href = "mailto:" + email;
    }
  }
  return (
    <div className="contact">
      <span>
        <a href={"mailto:" + email}>{email}</a>
        <button
          aria-label={copied ? "Email copied" : "Copy email"}
          title={copied ? "Copied" : "Copy email"}
          onClick={copy}
        >
          {copied ? <Check /> : <Copy />}
        </button>
      </span>
      <a href="https://github.com/ggggzj">GitHub</a>
      <a href="https://www.linkedin.com/in/zhengjiaguo/">LinkedIn</a>
    </div>
  );
}
export default function Portfolio() {
  return (
    <main id="top">
      <header>
        <div className="heading">
          <h1>Zhengjia Guo</h1>
          <a
            href={process.env.PUBLIC_URL + "/Zhengjia-Guo.pdf"}
            target="_blank"
            rel="noreferrer"
          >
            Résumé <ArrowUpRight />
          </a>
        </div>
        <p>
          Software engineer working on search and applied AI.
          <br />
          MS in Computer Science at USC, December 2026.
        </p>
        <Contact />
      </header>
      <Showcase />
      <details className="earlier">
        <summary>
          Earlier projects <ChevronDown />
        </summary>
        <ul>
          <li>
            Image compression — My model preserved detail in important regions.
            Across 100 images, structural similarity rose from 0.51 to 0.63
            compared with JPEG at the same file size.
          </li>
          <li>
            Customer segmentation — I grouped 2,240 customer profiles into five
            clusters with K-means.
          </li>
          <li>
            Building maintenance — I used Unity and Vuforia to overlay 3D pipes
            on printed floor plans.
          </li>
          <li>
            Warehouse robotics — I built a vision system for picking up blocks
            in a simulation.
          </li>
          <li>
            Smart ventilation — I built an Arduino controller that responds to
            sensor changes in under a second.
          </li>
        </ul>
      </details>
      <section id="experience">
        <h2>Experience</h2>
        {jobs.map((j) => (
          <div className="job" key={j.company}>
            <div className="heading">
              <h3>{j.company}</h3>
              <small>{j.date}</small>
            </div>
            <div className="role">{j.role}</div>
            <p>{j.summary}</p>
            <details>
              <summary>
                More details <ChevronDown />
              </summary>
              <ul>
                {j.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </details>
          </div>
        ))}
      </section>
      <section id="education">
        <h2>Education</h2>
        <div className="heading">
          <h3>University of Southern California</h3>
          <small>Jan 2024 – Dec 2026</small>
        </div>
        <p>MS in Computer Science · Los Angeles, CA</p>
      </section>
      <footer>
        <a href={"mailto:" + email}>{email}</a>
        <a href="https://scholar.google.com/citations?user=7hLJq8UAAAAJ">
          Google Scholar
        </a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
