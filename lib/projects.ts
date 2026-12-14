export const projects = [
  {
    slug: "student-portfolio",
    name: "Student Portfolio",
    description:
      "A personal website introducing me and collecting the projects I build while studying information technology.",
  },
  {
    slug: "campus-event-planner",
    name: "Campus Event Planner",
    description:
      "A simple event-planning concept for sharing campus activities and keeping track of dates and details.",
  },
  {
    slug: "game-night-scoreboard",
    name: "Game Night Scoreboard",
    description:
      "A small scoreboard idea for keeping friendly online game matches organized and recording each round's results.",
  },
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio",
    description:
      "A personal website introducing me and sharing the projects I have worked on as a BSIT student.",
  },
  {
    slug: "student-profile",
    name: "Student Profile",
    description:
      "A simple profile page that presents a student's background, interests, and goals.",
  },
  {
    slug: "game-collection",
    name: "Game Collection",
    description:
      "A small catalog for keeping track of online games I enjoy and the details I want to remember about them.",
  },
] as const;

export type Project = (typeof projects)[number];
