"use client";

import Link from "next/link";

export default function ProjectsError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2">{error.message}</p>
      <button
        className="mt-4 mr-4 rounded border px-3 py-1"
        onClick={() => retry()}
      >
        Try again
      </button>
      <Link className="underline" href="/projects">
        Back to projects
      </Link>
    </main>
  );
}