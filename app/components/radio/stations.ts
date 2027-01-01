export const stations = [
  { id: "home", name: "Home", notes: [523, 659, 784] },
  { id: "work", name: "Work", notes: [392, 392, 523] },
  { id: "projects", name: "Projects", notes: [440, 554, 659, 880] },
  { id: "education", name: "Education", notes: [349, 440, 523] },
  { id: "stack", name: "Stack", notes: [330, 494, 330, 494] },
  { id: "blog", name: "Blog", notes: [587, 494, 659] },
  { id: "contact", name: "Contact", notes: [784, 659, 784, 1047] },
] as const;

export const LAST = stations.length - 1;
