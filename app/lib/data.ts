import {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  FaDocker,
  FaReact,
  FaAws,
} from "react-icons/fa6";
import {
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiTailwindcss,
  SiNestjs,
  SiHono,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiGithubactions,
  SiDigitalocean,
  SiExpress,
  SiOpenai,
  SiAnthropic,
  SiCloudflare,
  SiVercel,
  SiSqlite,
  SiVitest,
  SiJest,
  SiSwagger,
  SiGnubash,
} from "react-icons/si";

export const fullName = "Samir Khanal";
export const title = "Full-stack software engineer";
export const email = "khanalsamirwork@gmail.com";
export const githubUsername = "khanal-samir";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
] as const;

export const socials = [
  {
    name: "GitHub",
    icon: FaGithub,
    href: "https://github.com/khanal-samir",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/samir-khanal-dev",
  },
  {
    name: "X (Twitter)",
    icon: FaXTwitter,
    href: "https://x.com/samir__dev",
  },
] as const;

export const techStack = [
  {
    name: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    icon: SiJavascript,
  },
  {
    name: "TypeScript",
    href: "https://www.typescriptlang.org/",
    icon: SiTypescript,
  },
  { name: "React", href: "https://react.dev/", icon: FaReact },
  { name: "Next.js", href: "https://nextjs.org/", icon: SiNextdotjs },
  {
    name: "Tailwind CSS",
    href: "https://tailwindcss.com/",
    icon: SiTailwindcss,
  },
  { name: "Express", href: "https://expressjs.com/", icon: SiExpress },
  { name: "NestJS", href: "https://nestjs.com/", icon: SiNestjs },
  { name: "Hono", href: "https://hono.dev/", icon: SiHono },
  {
    name: "PostgreSQL",
    href: "https://www.postgresql.org/",
    icon: SiPostgresql,
  },
  { name: "MongoDB", href: "https://www.mongodb.com/", icon: SiMongodb },
  { name: "Redis", href: "https://redis.io/", icon: SiRedis },
  { name: "SQLite", href: "https://www.sqlite.org/", icon: SiSqlite },
  { name: "Vitest", href: "https://vitest.dev/", icon: SiVitest },
  { name: "Jest", href: "https://jestjs.io/", icon: SiJest },
  { name: "Swagger", href: "https://swagger.io/", icon: SiSwagger },
  { name: "Bash", href: "https://www.gnu.org/software/bash/", icon: SiGnubash },
  { name: "Docker", href: "https://www.docker.com/", icon: FaDocker },
  {
    name: "GitHub Actions",
    href: "https://github.com/features/actions",
    icon: SiGithubactions,
  },
  { name: "AWS", href: "https://aws.amazon.com/organizations/", icon: FaAws },
  {
    name: "DigitalOcean",
    href: "https://www.digitalocean.com/",
    icon: SiDigitalocean,
  },
  {
    name: "Cloudflare",
    href: "https://www.cloudflare.com/",
    icon: SiCloudflare,
  },
  { name: "Vercel", href: "https://vercel.com/", icon: SiVercel },
  { name: "OpenAI", href: "https://platform.openai.com/", icon: SiOpenai },
  { name: "Claude", href: "https://claude.com/", icon: SiAnthropic },
] as const;

export const experiences = [
  {
    role: "Associate Software Engineer",
    company: "Dohoro Management Pvt. Ltd.",
    duration: "April 2026 – Present",
    type: "Full-time",
    website: "https://www.dohoro.com/",
    description:
      "I build features for the company's ERP on both sides of the stack: the React screens and the Express APIs behind them.",
    bullets: [
      "React front end, with RTK Query for fetching data and Redux Toolkit for shared state.",
      "Express APIs that serve those screens.",
      "Sprint planning with the rest of the team.",
    ],
    tech: [
      "React",
      "Express",
      "RTK Query",
      "Redux Toolkit",
      "TypeScript",
      "Jest",
      "Jira",
    ],
  },
  {
    role: "Junior Software Engineer",
    company: "Sync GTM",
    duration: "June 2025 – March 2026",
    type: "Full-time",
    website: "https://syncgtm.com/",
    description:
      "I worked on three parts of the product: its data tables, its connections to other platforms, and its AI workflows.",
    bullets: [
      "Virtualized and paginated the tables so they could handle large numbers of rows.",
      "Grouped cell updates into batches to cut the overhead of many small transactions.",
      "Connected outside business platforms through REST APIs and webhooks.",
      "Built agent workflows on OpenAI and Anthropic models to automate business processes.",
    ],
    tech: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "NestJS",
      "TypeScript",
      "Socket.io",
      "Redis",
      "OpenAI",
      "Anthropic",
    ],
  },
  {
    role: "Frontend Intern",
    company: "The Occupi",
    duration: "March 2025 – May 2025",
    type: "Part-time",
    website: "https://theoccupi.com/",
    description:
      "A part-time internship on the dashboard of a property platform.",
    bullets: [
      "Built dashboard components, and the popups for ads, quizzes and rewards.",
      "Turned Figma designs into React components.",
      "Refactored older React components so they could be reused.",
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Figma"],
  },
] as const;

export const education = {
  degree: "Bachelor of Science in Computer Science & Information Technology",
  school: "Tribhuvan University",
  duration: "Joined in 2023",
  description:
    "Coursework in algorithms, data structures, software engineering and databases. Nepal Tech, the laptop store under Projects, was built for a college project.",
} as const;
