import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Project not found</h1>
      <p className="mt-2">
        We could not find that project. Head back home to explore.
      </p>
      <Link className="mt-4 inline-block underline" href="/">
        Back home
      </Link>
    </main>
  );
}
