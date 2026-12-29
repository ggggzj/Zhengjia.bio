import {
  internships,
  projects,
  type Project,
  type Internship,
} from "./content";

export const sections = {
  home: "whoami",
  projects: "ls projects/",
  experience: "ls experience/",
  about: "cat about.md",
  skills: "ls skills/",
  education: "cat education.md",
  research: "ls research/",
  now: "cat now.md",
  contact: "cat contact.txt",
  resume: "ls resumes/",
  help: "help",
  clear: "clear",
};
export type Page = keyof typeof sections | Project | Internship;
export type Command = Page | "theme" | "light" | "dark" | "back";

function owns<T extends object>(
  object: T,
  key: string,
): key is keyof T & string {
  return Object.prototype.hasOwnProperty.call(object, key);
}
export const isProject = (key: string): key is Project => owns(projects, key);
export const isInternship = (key: string): key is Internship =>
  owns(internships, key);

const aliases: Record<string, Command> = {
  "?": "help",
  ls: "home",
  "ls -la": "home",
  "ls -l": "home",
  whoami: "home",
  cd: "home",
  "~": "home",
  top: "home",
  work: "projects",
  portfolio: "home",
  "..": "back",
  back: "back",
  exit: "home",
  reset: "home",
  jobs: "experience",
  internships: "experience",
  usc: "trojanwalk",
  "usc sandbox": "trojanwalk",
  "usc-sandbox": "trojanwalk",
  sandbox: "trojanwalk",
  bingo: "bingocareer",
  coffee: "coffeecompass",
  gensee: "genseeai",
  "holiday sunshine": "holiday",
  "holiday-sunshine": "holiday",
  window: "about",
  story: "about",
  stack: "skills",
  "tech stack": "skills",
  email: "contact",
  github: "contact",
  linkedin: "contact",
  résumé: "resume",
  cv: "resume",
  resumes: "resume",
  image: "compression",
  "image compression": "compression",
  "image-compression": "compression",
  cls: "clear",
  theme: "theme",
  light: "light",
  dark: "dark",
};

// The input only selects portfolio pages and display options.
export function parseCommand(raw: string): Command | null {
  const key = raw
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ")
    .replace(/^(cat|ls|open|cd) +/, "")
    .replace(/^~?\//, "")
    .replace(/\/+$/, "")
    .replace(/\/readme\.md$/, "")
    .replace(/^(projects|experience)\//, "")
    .replace(/\.(md|txt|pdf)$/, "");
  if (!key) return raw.trim() ? "home" : "help";
  if (owns(aliases, key)) return aliases[key];
  if (isProject(key) || isInternship(key) || owns(sections, key)) return key;
  return null;
}

export function pageFromHash(): Page {
  const key = window.location.hash.slice(1).toLowerCase();
  if (isProject(key) || isInternship(key) || owns(sections, key)) return key;
  return "home";
}
export function promptFor(page: Page) {
  if (isProject(page))
    return "cat " + projects[page].name.replace(/ /g, "-") + "/README.md";
  if (isInternship(page))
    return "cat " + internships[page].name.replace(/ /g, "-") + ".md";
  return sections[page];
}
