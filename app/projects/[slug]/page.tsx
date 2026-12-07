import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  // Two-second demo delay from class so the loading screen can be seen.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("This project failed to load. Please try again.");
  }

  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-4">{project.name}</h1>
      <p className="text-lg text-gray-600 mb-6">{project.description}</p>
      <FavoriteButton />
      <div>
        <Link href="/projects" className="underline">Back to Projects</Link>
      </div>
    </main>
  );
}
