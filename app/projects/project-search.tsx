"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

type ProjectSearchProps = {
  projects: Project[];
};

export default function ProjectSearch({ projects }: ProjectSearchProps) {
  const [search, setSearch] = useState("");

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return projects;

    return projects.filter((project) =>
      [project.name, project.description, project.slug].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  }, [projects, search]);

  return (
    <section aria-label="Search projects">
      <label htmlFor="project-search" className="mb-2 block font-medium">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search by project name or description..."
        className="mb-6 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
      />

      {filteredProjects.length > 0 ? (
        <div className="grid gap-5">
          {filteredProjects.map((project) => (
            <article key={project.slug} className="rounded-xl border p-5 shadow-sm">
              <h2 className="mb-2 text-2xl font-semibold">{project.name}</h2>
              <p className="mb-4 text-gray-600">{project.description}</p>
              <Link
                href={`/projects/${project.slug}`}
                className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                View Project
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p role="status" className="rounded-lg border border-dashed p-5 text-gray-600">
          No projects found.
        </p>
      )}
    </section>
  );
}
