export const PROFILE = {
  name: "Irfan Nur Wicaksono",
  nickname: "FUN",
  tagline: "CS Student @UMP",
  bio: "Just some average tech enthusiasts who like playing video games & anime stuff.",
  facts: [
    "Computer Science student at Universitas Muhammdiyah Purwokerto",
    "Interested in realtime apps, tools, and graphics experiments",
    "Hobies: Anime related stuff, movie, video games",
    "MY BINI: Tanga Ibuki",
  ],
};

export const SKILLS_DATA = [
  {
    title: "React",
    description: "Web Technologies",
    imageUrl:
      "https://img.icons8.com/?size=96&id=NfbyHexzVEDk&format=png&color=ffffff",
  },
  {
    title: "JavaScript",
    description: "Web Technologies",
    imageUrl:
      "https://img.icons8.com/?size=96&id=108784&format=png&color=ffffff",
  },
  {
    title: "TypeScript",
    description: "Web Technologies",
    imageUrl:
      "https://img.icons8.com/?size=96&id=uJM6fQYqDaZK&format=png&color=ffffff",
  },
  {
    title: "CSS / Tailwind",
    description: "Web Technologies",
    imageUrl:
      "https://img.icons8.com/?size=96&id=21278&format=png&color=ffffff",
  },
  {
    title: "HTML",
    description: "Web Technologies",
    imageUrl:
      "https://img.icons8.com/?size=96&id=20909&format=png&color=ffffff",
  },
  {
    title: "Git / GitHub",
    description: "Tools & Technologies",
    imageUrl:
      "https://img.icons8.com/?size=96&id=20906&format=png&color=ffffff",
  },
];

export const SKILL_DETAILS = {
  React:
    "Builds responsive frontends with component architecture, reusable UI patterns, and state-driven interactions.",
  JavaScript:
    "Uses modern ES features for app logic, event handling, and browser-side architecture.",
  TypeScript:
    "Applies type-safe interfaces and models to improve maintainability and reduce runtime bugs.",
  "CSS / Tailwind":
    "Builds layered UI styling systems with utility-first speed and custom visual refinements.",
  HTML: "Creates semantic, accessible document structure with strong content hierarchy.",
  "Git / GitHub":
    "Manages version control, branching workflows, and collaboration-ready repositories.",
};

export const PROJECTS_DATA = [
  {
    title: "Persona 3 Reload Protofo",
    description:
      "Persona 3 Reload-inspired portfolio with animated menu system, video backgrounds, page transitions.",
    liveUrl: "https://github.com/embuh75/fun-p3r-protofolio",
    imageUrl: "/og-image.jpg",
  },
  {
    title: "Check My GitHub",
    description:
      "For more projects, visit my GitHub profile where I regularly update my repositories.",
    imageUrl: "https://avatars.githubusercontent.com/u/26837677?v=4",
    liveUrl: "https://github.com/embuh75",
  },
];

export const TIMELINE_EVENTS = [
  {
    category: "Achievement",
    title: "Dicoding - Back-End Pemula dengan JavaScript 2025",
    text: "Certificate of Completion for the Beginner Back-End Development Class with JavaScript.",
    timetext: "November 2025",
  },
  {
    category: "Achievement",
    title: "Dicoding - Belajar Dasar Pemrograman JavaScript 2026",
    text: "Certificate of Completion for the JavaScript Programming Basics Course.",
    timetext: "January 2026",
  },
  {
    category: "Education",
    title: "Computer Science Engineering Student",
    text: "Currently pursuing a degree at the University Muhammadiyah Purwokerto, Purwokerto.",
    timetext: "2022-Present",
  },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/gaplek.l" },
  { label: "X", href: "https://x.com/yaembuh47" },
  {
    label: "Discord",
    href: "https://www.discord.com/users/1038497745511661610",
  },
  { label: "Steam", href: "https://steamcommunity.com/id/embuh/" },
  { label: "GitHub", href: "https://www.github.com/embuh75" },
];

export const ALL_LINKS = [
  ...SOCIAL_LINKS,
  ...PROJECTS_DATA.map((project) => ({
    label: project.title,
    href: project.liveUrl,
  })),
].filter(
  (entry, index, all) =>
    all.findIndex((item) => item.href === entry.href) === index,
);
