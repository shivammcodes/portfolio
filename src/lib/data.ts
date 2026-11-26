// ─────────────────────────────────────────────────────────────
// All portfolio content lives here.
//
// PHOTOS: put files in /public and set the path, e.g.
//   portrait: "/me.jpg"
//   image:    "/projects/assignify.jpg"
// While a path is null, a placeholder frame is shown instead.
//
// LIVE LINKS: set `live` to your Vercel URL once deployed.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Shivam Sharma",
  role: "Full stack developer",
  location: "Jaipur, Rajasthan",
  email: "shivamcodesss@gmail.com",
  github: "https://github.com/shivammcodes",
  linkedin: "https://www.linkedin.com/in/shivam-sharma-b03134289",
  resume: null as string | null, // e.g. "/Shivam_Sharma_Resume.pdf"
  portrait: null as string | null, // e.g. "/me.jpg"
  // Optional hero background video (muted, looping), e.g. "/hero.mp4".
  // While null, the hero uses the live WebGL shader instead.
  heroVideo: null as string | null,
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  pitch: string;
  points: string[];
  stack: string[];
  year: string;
  image: string | null;
  live: string | null;
  repo: string | null;
  tone: "rose" | "marigold" | "paper";
};

export const projects: Project[] = [
  {
    slug: "assignify",
    name: "Assignify",
    kind: "AI ticket triage",
    pitch:
      "Support tickets sort themselves. Every new ticket is classified, prioritised and routed to the right person without anyone reading it first.",
    points: [
      "Multi-step AI workflows run in Inngest background functions, so the API answers instantly",
      "Express REST API on MongoDB with JWT auth middleware",
      "Nodemailer alerts the assignee the moment a ticket lands",
    ],
    stack: ["React", "Node.js", "Express", "Inngest", "MongoDB", "JWT"],
    year: "2026",
    image: "/projects/assignify.webp",
    live: "https://assignify-v1.vercel.app/",
    repo: null,
    tone: "rose",
  },
  {
    slug: "wander-ai",
    name: "Wander AI",
    kind: "AI travel planner",
    pitch:
      "Five answers in, a full trip out. Gemini turns where, when, budget, pace and interests into a day-by-day itinerary with timings, places and costs.",
    points: [
      "Two-layer Zod pipeline checks the input and all five sections of the model's output before saving",
      "Clerk sign-in with per-user trip storage in MongoDB",
      "Interactive itinerary maps drawn with MapLibre GL",
    ],
    stack: ["Next.js", "TypeScript", "Gemini API", "MongoDB", "Clerk", "Zod"],
    year: "2026",
    image: null,
    live: null,
    repo: null,
    tone: "marigold",
  },
  {
    slug: "blogify",
    name: "Blogify",
    kind: "AI blog platform",
    pitch:
      "A blogging platform with a rich-text editor and one-click AI summaries, built to load fast: 99+ Lighthouse performance and zero layout shift.",
    points: [
      "Tiptap editor with Cloudinary image uploads and full CRUD",
      "Gemini summaries with Zod-validated requests and responses",
      "JWT sessions and bcrypt-hashed passwords",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "Gemini API", "Cloudinary", "Zod"],
    year: "2026",
    image: "/projects/blogify.jpg",
    live: "https://blogify-roan-six.vercel.app/",
    repo: null,
    tone: "paper",
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "C++"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui", "MapLibre GL"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "REST APIs", "JWT", "Clerk", "Zod", "Nodemailer"],
  },
  {
    group: "AI",
    items: ["Gemini API", "Inngest", "AgentKit", "Prompt engineering", "Structured output"],
  },
  { group: "Data", items: ["MongoDB", "Mongoose", "PostgreSQL"] },
];

export const recognition = [
  {
    title: "Smart India Hackathon",
    detail: "Finalist, top 10 of 500 teams",
  },
  {
    title: "Odoo Hackathon",
    detail: "Top 50 teams nationally",
  },
  {
    title: "Coding Ninjas",
    detail: "Beginner to GenAI Engineer, 2026",
  },
];

export const education = {
  school: "JECRC University, Jaipur",
  degree: "B.Tech in Computer Science and Engineering",
  years: "2023 to 2027",
};
