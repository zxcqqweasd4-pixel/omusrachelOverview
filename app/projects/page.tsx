import { projects } from "@/lib/projects";
import ProjectSearch from "./search";

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      <p className="mt-2">
        Here are some projects I have worked on as a BSIT student.
      </p>
      <ProjectSearch projects={projects} />
    </main>
  );
}
