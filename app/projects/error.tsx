"use client";

import Link from "next/link";

type ProjectsErrorProps = {
  error: Error & { digest?: string };
};

export default function ProjectsError({ error }: ProjectsErrorProps) {
  function retry() {
    window.location.reload();
  }

  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold">Error Loading Project</h1>
      <p className="mt-3 text-red-600">{error.message}</p>
      <button
        type="button"
        onClick={retry}
        className="mt-5 rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
      >
        Try Again
      </button>
      <p className="mt-4">
        <Link href="/projects" className="underline">Back to Projects</Link>
      </p>
    </main>
  );
}
