export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center px-6 text-center">
      <h1 className="neon-title text-5xl font-bold">Muhammad Usman Iftikhar</h1>
      <p className="neon-accent mt-4 text-xl">
        Engineering with Intent & Intelligence over Automation
      </p>
      <p className="text-soft mt-6 max-w-2xl leading-8">
        AI Engineer focused on backend, model training, and intelligent automation.
        Explore my skills, projects, and blog to learn more about my journey.
      </p>
      <a
        href="/contact"
        className="obsidian-panel mt-8 rounded-md px-6 py-3 font-semibold text-cyan-200 transition hover:scale-[1.02]"
      >
        Get in Touch
      </a>
    </main>
  )
}
