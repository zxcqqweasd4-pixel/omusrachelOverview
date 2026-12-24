"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({
  projects,
}: {
  projects: readonly Project[];
}) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <section className="mt-8">
      <label className="block font-semibold text-slate-800" htmlFor="project-search">
        Search projects
      </label>
      <input
        className="mt-2 w-full max-w-sm rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900"
        id="project-search"
        onChange={(event) => setQuery(event.target.value)}
        type="search"
        value={query}
      />
      {filteredProjects.length > 0 ? (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <li
              key={project.slug}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-bold text-slate-900">{project.name}</h2>
              <p className="mt-3 leading-7 text-slate-600">{project.description}</p>
              <Link
                className="mt-5 inline-block font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4"
                href={`/projects/${project.slug}`}
              >
                View project
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4" role="status">
          No projects found.
        </p>
      )}
    </section>
  );
}
