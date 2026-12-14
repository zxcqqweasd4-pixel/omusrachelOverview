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
    <section className="mt-4">
      <label className="block" htmlFor="project-search">
        Search projects
      </label>
      <input
        className="mt-1 w-full max-w-sm rounded border px-3 py-2"
        id="project-search"
        onChange={(event) => setQuery(event.target.value)}
        type="search"
        value={query}
      />
      {filteredProjects.length > 0 ? (
        <ul className="mt-4 list-disc space-y-2 pl-6">
          {filteredProjects.map((project) => (
            <li key={project.slug}>
              <Link className="underline" href={`/projects/${project.slug}`}>
                {project.name}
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
