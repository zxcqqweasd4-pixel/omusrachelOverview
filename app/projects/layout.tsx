export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section>
      <h2 className="border-b px-8 py-3 text-sm font-semibold">
        Rachel&apos;s project notebook
      </h2>
      {children}
    </section>
  );
}
