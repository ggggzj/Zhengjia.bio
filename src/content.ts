export const profile = {
  name: "Christine Guo",
  username: "christine",
  aiResume: process.env.PUBLIC_URL + "/Zhengjia-Guo.pdf",
  sdeResume: process.env.PUBLIC_URL + "/Zhengjia-Guo-SDE.pdf",
  email: "christineguo610@gmail.com",
  github: "https://github.com/ggggzj",
  linkedin: "https://www.linkedin.com/in/zhengjiaguo/",
  scholar: "https://scholar.google.com/citations?user=7hLJq8UAAAAJ",
};

export const skills = {
  Backend: ["Python", "Java", "FastAPI", "SQL", "PostgreSQL"],
  "Web & mobile": ["TypeScript", "React", "Flutter"],
  "AI & search": ["RAG", "pgvector", "LLM evaluation"],
  Cloud: ["AWS", "Docker", "Kubernetes"],
};

export const projects = {
  trojanwalk: {
    name: "USC Sandbox",
    tagline: "A walkable 3D campus",
    summary:
      "I built this unofficial 3D version of USC so I could retrace my walk to class after graduation. Follow the marching band down Trousdale on game day, or try to find a seat in Leavey Library during finals.",
    stack: "JavaScript · Three.js · WebGL · OpenStreetMap",
    links: {
      "Explore campus": "https://trojanwalk.web.app/",
      "Game day": "https://trojanwalk.web.app/?activity=gameday",
      "Find a seat in Leavey": "https://trojanwalk.web.app/?activity=leavey",
    },
    notes: [
      "I converted OpenStreetMap coordinates to meters and used the outlines of 769 buildings on and around campus to build the 3D scene.",
      "In Leavey’s reading room, I tracked which desks were occupied so visitors could only sit down at a free desk.",
      "The renderer adds detail as you approach a building. If the frame rate drops, it lowers the resolution and reduces the size of the crowds.",
    ],
  },
  bingocareer: {
    name: "BingoCareer",
    tagline: "Visa sponsorship search",
    summary:
      "Does this job offer visa sponsorship? I built a Chrome extension for 120+ people across four job boards. It pairs an employer’s H-1B filing history with the actual wording of the job post.",
    stack: "React · FastAPI · PostgreSQL · Chrome MV3",
    links: {
      Website: "https://bingocareer.com/",
      "Chrome extension":
        "https://chromewebstore.google.com/detail/h1b-checker-for-linkedin/fjlefpeahmeahjbadnnogdnailahdafe",
    },
    notes: [
      "I turned 555 MB of Department of Labor filings into 72,000 searchable records. The Chrome extension and a React feed covering 43 job boards share the same FastAPI backend.",
      "On 268 labeled development examples, my rules produced 2 false warnings and missed 11 restrictions. Qwen 2.5 7B produced 16 false warnings and missed 1. I kept the rules because a false warning could cause someone to skip a job.",
      "On employer sites, legal footers triggered warnings across many listings. In checks covering 8,607 postings, the flag count fell from 694 to 153 after I added exceptions for those phrases.",
      "I moved a shared job search into a background worker. In spot checks, the new-grad endpoint went from 14.15 seconds to 308 ms with a prepared snapshot.",
    ],
  },
  coffeecompass: {
    name: "CoffeeCompass",
    tagline: "Bilingual café search near USC",
    summary:
      "“附近有安静、有插座的咖啡馆吗？” I built a search tool that understands that question in Chinese or English. It searches 100+ cafés. In load tests, 95% of searches took under 250 ms.",
    stack: "FastAPI · PostgreSQL · pgvector · Next.js",
    links: { GitHub: "https://github.com/ggggzj/Coffee-Compass" },
    notes: [
      "I combined semantic search with SQL filters. The map only shows cafés the search service actually returned.",
      "On a 52-café build, I tested 24 queries with 72 filter values. My extraction method made 3 errors, compared with 39 for the original prompt.",
      "In k6 load tests, I cut p95 search latency by 30% using an HNSW index, a cache for parsed queries and batched embeddings.",
      "The assistant sometimes searched seven times for the same request. I limited it to one search per turn and added a regression test.",
    ],
  },
  compression: {
    name: "Compression",
    tagline: "Semantic image compression",
    summary:
      "Which details should survive when an image has to fit in a tiny file? I scored regions by importance, allocated more bits to the important ones and used a diffusion model to restore detail.",
    stack: "SegFormer · InstructBLIP · GPT-4o · SUPIR",
    links: {},
    notes: [
      "I combined segmentation with image descriptions and a fixed scoring format so the pipeline could compare regions consistently.",
      "In one example, a 4 MB image compressed to 20 KB. I evaluated quality separately on 100 images, matching each file size to its JPEG baseline.",
    ],
  },
  tipplers: {
    name: "Tipplers",
    tagline: "LA cocktail bar map",
    summary:
      "Where can we get a drink and still hear each other? I mapped 30 cocktail bars in Los Angeles. You can filter by atmosphere, price or spirit, then save a shortlist for the evening.",
    stack: "React · TypeScript · Leaflet",
    links: {
      "Open map": "https://ggggzj.github.io/Tipplers-Cocktail-Map/",
      GitHub: "https://github.com/ggggzj/Tipplers-Cocktail-Map",
    },
    notes: [],
  },
};

export const internships = {
  solaview: {
    name: "SolaView",
    role: "Software Engineer Intern",
    date: "Aug 2026 – Present",
    location: "Toronto · Remote",
    url: "https://www.solaview.ca/",
    summary:
      "I shipped features for a bilingual Flutter and Supabase app that helps players find courts, organize games and trade gear. Waiting for the app’s configuration before loading map tiles cut redundant startup requests by 50%.",
    notes: [
      "The map showed a watermark even though the server returned HTTP 200. I traced the issue to a missing key in the tile URL, corrected the configuration and added a regression test.",
      "I stopped a web release after spotting two access-control issues during code review. On mobile, I built a reusable widget for authentication and loading states.",
      "I added Frisbee to the sports catalog with a PostgreSQL data migration. The schema, app types and API stayed the same.",
    ],
  },
  genseeai: {
    name: "GenseeAI",
    role: "AI Engineer Intern",
    date: "May – Aug 2026",
    location: "Los Angeles",
    url: "https://www.gensee.ai/",
    summary:
      "I built two Python pipelines to spot AI announcements on Hacker News and trace GitHub visits back to posts. They tracked 30,000 posts and 1.16 million ranking snapshots over 33 nights.",
    notes: [
      "I integrated Claude and Gemini behind a shared interface. I stored model judgments separately so we could discard a bad answer without losing the source data.",
      "I used Hacker News scores as proxy labels for 367 examples. When testing a replacement model, I replayed three saved prompts. It reported growth in all three despite missing baselines, so I kept Claude.",
      "I fixed a permissions issue that stopped the nightly job before logging began. Collection then ran for 29 consecutive nights without a failure.",
    ],
  },
  holiday: {
    name: "Holiday Sunshine",
    company: "Holiday Sunshine Global Travel Service",
    role: "Software Engineering Intern",
    date: "Aug – Sep 2022",
    location: "Beijing",
    summary:
      "I automated daily log cleanup and weekly reporting for a travel company in Beijing. The Python scripts cut manual processing time by about 60% and saved the team about four hours a week on reports.",
    notes: [
      "I fixed a parsing error and added shared data-loading and error-handling utilities. Processing errors fell by 15%.",
    ],
  },
};
export type Project = keyof typeof projects;
export type Internship = keyof typeof internships;
