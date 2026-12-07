export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-8">
      <section className="w-full max-w-xl">
        <p className="mb-3 text-xs font-medium tracking-widest text-zinc-500 uppercase">
          Development workspace
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">CodeSpace</h1>
        <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          Next.js App Router is ready. Start building in app/page.tsx.
        </p>
      </section>
    </main>
  );
}
