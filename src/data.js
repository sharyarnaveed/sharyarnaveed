export const EMAIL = "sharyarmalik430@gmail.com";
export const GITHUB_USER = "sharyarnaveed";

export const socials = [
  { label: "github", href: "https://github.com/sharyarnaveed" },
  { label: "linkedin", href: "https://www.linkedin.com/in/sharyar-naveed-a3b14a27b/" },
  { label: "instagram", href: "https://www.instagram.com/sharyar_naveed/" },
];

export const stats = [
  { value: "3 yrs", label: "shipping production" },
  { value: "15+", label: "projects built" },
  { value: "2,500+", label: "timetablr users" },
];

export const experience = [
  {
    company: "Infrix",
    role: "ai & full stack developer",
    type: "remote · fremont, ca",
    dates: "apr – oct 2026",
    summary:
      "Built AI agents with tool calling workflows inside live websites, so users could run product features through natural language requests. Shipped auth and role based access features end to end with a US based team.",
    stack: ["llm agents", "tool calling", "typescript", "rest apis"],
  },
  {
    company: "Inostrik",
    role: "full stack developer",
    type: "remote · part time",
    dates: "nov 2024 – jan 2026",
    summary:
      "Delivered production web apps for international clients, including a multi portal wholesale order management platform with vendor management, payouts and finance reconciliation.",
    stack: ["react", "next.js", "supabase", "appwrite"],
  },
  {
    company: "Prosensia",
    role: "php developer",
    type: "remote",
    dates: "nov 2023 – jul 2024",
    summary:
      "Engineered core features for an AI enabled predictive maintenance platform for air conditioning systems, and a real time dashboard to monitor and control IoT devices from live sensor data.",
    stack: ["php", "iot", "real time dashboards"],
  },
  {
    company: "Orca Clan Tech",
    role: "junior web developer",
    type: "abbottabad, pk",
    dates: "jul – oct 2023",
    summary:
      "Delivered four client web apps: a food delivery platform, an online car showroom, a weather dashboard and a QR code generator.",
    stack: ["html", "css", "javascript"],
  },
];

export const education = {
  degree: "bs software engineering",
  school: "Pak-Austria Fachhochschule Institute of Applied Sciences and Technology",
  dates: "2022 – 2026",
};

export const achievements = [
  {
    title: "Galactic Problem Solver",
    detail: "NASA International Space Apps Challenge 2025",
  },
];

export const projects = [
  {
    title: "TimeTablr",
    role: "mobile app",
    year: "2025",
    image: "/timetablr.png",
    summary:
      "Student timetable app on Google Play with 2,500+ users. Migrated from a Vue PWA to React Native, with AI agent features, Elasticsearch search, Redis caching and cron driven class reminders, running on a self managed three server Docker cluster.",
    stack: ["react native", "next.js", "supabase", "elasticsearch", "redis", "docker"],
    live: "https://www.timetablr.tech/",
  },
  {
    title: "Peacock Wholesale OMS",
    role: "full stack",
    year: "2025",
    image: "/peacock-wholesale.png",
    summary:
      "Multi tenant, multi portal order management for a global K Beauty wholesaler: role based access, vendor and order workflows, payouts through Airwallex and Wise, finance reconciliation and Intercom ticket sync.",
    stack: ["next.js", "typescript", "supabase", "airwallex", "wise", "intercom"],
    live: "https://peacockwholesale.io/products",
  },
  {
    title: "Prepzy",
    role: "final year project",
    year: "now",
    image: "/fyp.png",
    summary:
      "AI exam prep for FSc and pre medical students, built on a Qwen 2.5 3B model I fine tuned on a curated curriculum dataset. Quiz generation, document summaries, study planning and targeted practice, with retrieval experiments on Sentence Transformers and FAISS.",
    stack: ["python", "qwen 2.5", "hugging face", "fine tuning", "faiss"],
    live: "https://prepzy.tech/",
  },
  {
    title: "Backloom",
    role: "cli tool",
    year: "2026",
    summary:
      "Open source npm CLI that scaffolds structured Express backends in JavaScript or TypeScript, with input validation, overwrite protection and unit tests. One command: npx backloom init.",
    stack: ["node.js", "typescript", "express", "npm"],
    live: "https://www.npmjs.com/package/backloom",
    github: "https://github.com/sharyarnaveed/Backloom",
  },
  {
    title: "Medistry",
    role: "landing platform",
    year: "2026",
    image: "/medistry.png",
    summary:
      "Conversion focused NMDCAT prep platform with PMDC aligned program pages, mentor profiles and enrollment flows.",
    stack: ["next.js", "edtech"],
    live: "https://www.medistry.pk/",
  },
  {
    title: "Bonny",
    role: "backend",
    year: "2025",
    image: "/bonny.png",
    summary:
      "Backend for a location based restaurant discount platform: Stripe coupon payments, map discovery and single use QR redemption.",
    stack: ["node.js", "express", "stripe", "postgresql"],
    live: "https://www.bonny.at/",
  },
  {
    title: "Spelling Bee",
    role: "realtime game",
    year: "2025",
    image: "/spellinhome.png",
    summary: "Real time multiplayer spelling battles built with Nuxt and Appwrite.",
    stack: ["nuxt", "appwrite", "socket.io"],
    live: "https://spelling-bee.appwrite.network/",
    github: "https://github.com/sharyarnaveed/spelling-bee.git",
  },
  {
    title: "Plyzrx",
    role: "backend",
    year: "2025",
    image: "/plyzx.png",
    summary:
      "APIs and admin panel for a UNO tournament platform: tournaments, matches and reward distribution, plus the landing page.",
    stack: ["next.js", "node.js", "rest apis"],
    github: "https://github.com/sharyarnaveed/plyzrx.git",
  },
];

export const tools = [
  { label: "ai & llms", items: ["hugging face", "langchain", "qwen 2.5", "mistral", "gemini api", "fine tuning", "agents", "tool calling"] },
  { label: "retrieval", items: ["sentence transformers", "embeddings", "faiss", "elasticsearch", "pdfplumber"] },
  { label: "languages", items: ["python", "typescript", "javascript", "sql", "php", "c++"] },
  { label: "backend", items: ["node.js", "express", "fastify", "postgresql", "supabase", "redis", "mongodb", "bullmq"] },
  { label: "frontend", items: ["react", "next.js", "vue", "nuxt", "react native", "tailwind"] },
  { label: "shipping", items: ["docker", "github actions", "nginx", "llama.cpp", "linux"] },
];
