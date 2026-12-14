import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (slug === "broken") {
    throw new Error("This project page is broken on purpose.");
  }

  if (!project) {
    notFound();
  }

  // Demo delay so the loading screen is visible.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{project.name}</h1>
      <p className="mt-2">{project.description}</p>
      <FavoriteButton />
      <Link href="/projects" className="mt-4 inline-block underline">
        Back to projects
      </Link>
    </main>
  );
}