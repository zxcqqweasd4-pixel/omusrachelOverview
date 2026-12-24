import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <section className="rounded-2xl bg-sky-50 px-8 py-12">
        <p className="mb-3 font-semibold text-sky-700">Welcome to my personal site</p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-950">
          Hello, my name is Keicth Martin Alilin
        </h1>
        <p className="mt-5 max-w-2xl leading-7 text-slate-700">
          I live in Pooc Oriental, Tubigon, Bohol, and I am a BSIT student who
          enjoys playing online games. I am learning to build useful and
          approachable websites.
        </p>
        <Link
          href="/projects"
          className="mt-7 inline-block rounded-lg bg-sky-700 px-5 py-3 font-semibold text-white transition hover:bg-sky-800"
        >
          See my projects
        </Link>
      </section>
    </main>
  );
}