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

export const PROJECTS_DATA = [
  /* {
    title: "CTF Writeups",
    description:
      "CTF challenge writeups and solutions. They are Posted on Medium and Gitbook.",
    liveUrl: "https://wal-z1.gitbook.io/ctf-writeups/",
    imageUrl:
      "https://wal-z1.gitbook.io/ctf-writeups/~gitbook/image?url=https%3A%2F%2F2624154400-files.gitbook.io%2F%7E%2Ffiles%2Fv0%2Fb%2Fgitbook-x-prod.appspot.com%2Fo%2Fspaces%252F4OvKEpLXu1wSu4axZw47%252Fuploads%252FIpUdZCncnMwSHYOrK8Gj%252Fimage.png%3Falt%3Dmedia%26token%3D9c012983-2c3f-409c-b926-4a3ca4cecbdd&width=400&dpr=3&quality=100&sign=33a826a4&sv=2",
  },
  {
    title: "Sand",
    description:
      "A social platform named Sand, focused on clean design and simplicity. The Frontend is mostly built however no backend integration YET!",
    liveUrl: "https://github.com/wal-z1/Sand",
    imageUrl: "/Images/SANDUncompletedScreen.png",
  },
  {
    title: "Book Tracker",
    description:
      "A minimal book tracker simple design , Really simple and isn't overloaded with features",
    imageUrl: "/Images/booktr.png",
    liveUrl: "https://github.com/wal-z1/book-tracker",
  },
  {
    title: "1CP Semester Calculator",
    description:
      "A web-based calculator to help 1CP(ESI) students organize and calculate their semester marks.",
    imageUrl: "/Images/Screenshot 1cpavg .png",
    liveUrl: "https://github.com/wal-z1/1CP-Avg",
  },
  {
    title: "Echo",
    description:
      "Real-time chat application with FastAPI WebSocket backend and React frontend. Supports multiple chat rooms with live user presence and instant message broadcasting.",
    imageUrl: "/Images/ECHO.png",
    liveUrl: "https://github.com/wal-z1/Echo",
  },
  {
    title: "GLSL Shader Experiments",
    description:
      "Collection of GLSL fragment shaders exploring graphics programming concepts. Built with Three.js and React, demonstrating visual effects and mathematical animations.",
    imageUrl: "/Images/opengl.jpg",
    liveUrl: "https://github.com/wal-z1/GLSL-mini",
  },
  {
    title: "Check My GitHub",
    description:
      "For more projects, visit my GitHub profile where I regularly update my repositories.",
    imageUrl: "/Images/Github.webp",
    liveUrl: "https://github.com/wal-z1",
  }, */
];

export const TIMELINE_EVENTS = [
  /* {
    category: "Achievement",
    title: "Onsite CTF - Cyber Summit - 2026",
    text: "Competed with Team IrgaZEN at Cyber Summit hosted by Shellmates & Quanta Club. Placed #2, tied with the 1st team on points because of time difference.",
    timetext: "February 2026",
  },
  {
    category: "Achievement",
    title: "First On-Site CTF - BSides Algiers 2025",
    text: "Competed with Team IrgaZEN at BSides Algiers 7th edition hosted by Shellmates. Placed #7 on-site and #18 online out of 330 teams.",
    timetext: "December 2025",
  },
  {
    category: "Education",
    title: "Computer Science Engineering Student",
    text: "Currently pursuing a degree at the Higher National School of Computer Science (ESI), Algiers.",
    timetext: "2024 - Present",
  },
  {
    category: "Education",
    title: "Baccalaureate in Mathematics",
    text: "Graduated from Nasri Ramdan High, achieving a score of 18.66/20.",
    timetext: "July 2024",
  },
  {
    category: "Professional Experience",
    title: "Freelance Video Editor",
    text: "Edited video content for various clients. Open to new projects.",
    timetext: "Summer 2022 - Present",
  }, */
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/gaplek.l" },
  { label: "X", href: "https://x.com/yaembuh47" },
  { label: "Discord", href: "https://www.discord.com/users/1038497745511661610" },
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
