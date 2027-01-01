import {
  education,
  email,
  experiences,
  githubUsername,
  techStack,
} from "./data";

/**
 * The stops along the hero road, in page order. `id` is the home section each
 * one stands for.
 */
export const STOPS: readonly { id: string; name: string; fact?: string }[] = [
  { id: "projects", name: "Projects" },
  {
    id: "experience",
    name: "Experience",
    fact: `Now at ${experiences[0].company.split(" ")[0]}`,
  },
  { id: "education", name: "Education", fact: education.school },
  { id: "year", name: "My year", fact: `GitHub: ${githubUsername}` },
  { id: "stack", name: "Stack", fact: `${techStack.length} tools on board` },
  { id: "blog", name: "Blog" },
  { id: "contact", name: "Contact", fact: email },
];
