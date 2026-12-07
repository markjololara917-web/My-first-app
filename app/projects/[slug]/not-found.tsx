import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold">Project Not Found</h1>
      <p className="mt-3 text-gray-600">
        Sorry, the project you are looking for is not in my projects collection.
      </p>
      <Link
        href="/"
        className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
      >
        Back to Home
      </Link>
    </main>
  );
}
