import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export const metadata = { title: "Projects | Markjolo Lara" };

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="mb-2 text-4xl font-bold">My Projects</h1>
      <p className="mb-6 text-gray-600">Here are some projects I have worked on.</p>

      <ProjectSearch projects={projects} />

      <section className="mt-8 grid gap-5" aria-label="Page demos">
        <div className="rounded-xl border p-5 shadow-sm">
          <h2 className="mb-2 text-2xl font-semibold">Error Screen Demo</h2>
          <p className="mb-4 text-gray-600">Open this page to test the error screen.</p>
          <Link href="/projects/broken" className="inline-block rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700">
            View Error Screen
          </Link>
        </div>

        <div className="rounded-xl border p-5 shadow-sm">
          <h2 className="mb-2 text-2xl font-semibold">Not Found Screen Demo</h2>
          <p className="mb-4 text-gray-600">Open this page to test an unknown project.</p>
          <Link href="/projects/anything-else" className="inline-block rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-gray-700">
            View Not Found Screen
          </Link>
        </div>
      </section>
    </main>
  );
}
