import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import ProjectSearch from "./search";

export const metadata: Metadata = {
  title: "Projects | Keicth Martin Alilin",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight text-slate-950">Projects</h1>
      <p className="mt-3 text-slate-700">
        Here are some of the projects I have worked on as a BSIT student.
      </p>
      <ProjectSearch projects={projects} />
    </main>
  );
}
