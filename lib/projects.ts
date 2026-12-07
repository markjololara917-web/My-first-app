export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "fateroll",
    name: "FateRoll",
    description: "A Flutter app where users can roll dice and try different mini-games.",
  },
  {
    slug: "soundeffect",
    name: "SoundEffect",
    description: "A sound collection app for browsing and saving sound effects.",
  },
  {
    slug: "my-first-website",
    name: "My First Website",
    description: "A personal website made with Next.js while learning web development.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
