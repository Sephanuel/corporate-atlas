const modules = [
  {
    number: "01",
    title: "Company Intelligence",
    description:
      "Research company profiles, business activities, registration details, and corporate records.",
    icon: "▦",
    href: "/companies",
  },
  {
    number: "02",
    title: "Ownership Explorer",
    description:
      "Investigate direct and indirect ownership relationships across corporate structures.",
    icon: "◎",
    href: "/ownership",
  },
  {
    number: "03",
    title: "Business Groups",
    description:
      "Explore corporate groups, associated entities, and connected business networks.",
    icon: "⌘",
    href: "/groups",
  },
  {
    number: "04",
    title: "Financial Intelligence",
    description:
      "Examine financial information and understand the economic position of companies.",
    icon: "▤",
    href: "/financial",
  },
  {
    number: "05",
    title: "Global Corporate Map",
    description:
      "Understand corporate presence and relationships across countries and regions.",
    icon: "◇",
    href: "/map",
  },
  {
    number: "06",
    title: "Research Workspace",
    description:
      "Organize investigations, evidence, and corporate intelligence research.",
    icon: "⌕",
    href: "/research",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="flex h-20 items-center justify-between border-b border-border bg-surface px-8">
        <div>
          <p className="text-sm font-medium text-foreground">
            Intelligence Workspace
          </p>
          <p className="mt-1 text-xs text-muted">
            Global corporate intelligence platform
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-border px-3 py-1.5 text-xs text-muted">
            Development Preview
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
            CA
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-8 py-10">
        <section className="mb-10">
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-accent">
            CORPORATE ATLAS / OVERVIEW
          </p>

          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-foreground">
            Understand the world&apos;s corporate structures.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Discover companies, investigate ownership networks, and explore
            connected business groups through structured corporate intelligence.
          </p>
        </section>

        <section className="mb-10 rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-foreground">
              Start your research
            </h2>
            <p className="mt-1 text-sm text-muted">
              Search across companies, corporate groups, and business entities.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex min-h-12 flex-1 items-center gap-3 rounded-lg border border-border bg-background px-4">
              <span className="text-lg text-muted">⌕</span>
              <span className="text-sm text-muted">
                Search companies, groups, or identifiers...
              </span>
            </div>

            <button
              type="button"
              disabled
              className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white opacity-80"
            >
              Search
            </button>
          </div>
        </section>

        <section>
          <div className="mb-5 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Intelligence modules
              </h2>
              <p className="mt-1 text-sm text-muted">
                Explore the core capabilities of Corporate Atlas.
              </p>
            </div>

            <span className="text-xs text-muted">06 modules</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {modules.map((module) => (
              <article
                key={module.number}
                className="group rounded-xl border border-border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-xl text-accent">
                    {module.icon}
                  </span>

                  <span className="text-xs font-medium tracking-wider text-muted">
                    {module.number}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-foreground">
                  {module.title}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-muted">
                  {module.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs font-medium text-accent">
                    Explore module
                  </span>
                  <span className="text-accent transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-12 border-t border-border py-6">
          <div className="flex flex-col justify-between gap-2 text-xs text-muted sm:flex-row">
            <span>Corporate Atlas · Global corporate intelligence</span>
            <span>Prototype v0.1 · Development environment</span>
          </div>
        </footer>
      </main>
    </div>
  );
}