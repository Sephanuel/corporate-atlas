import Link from "next/link";

const navigation = [
  {
    section: "WORKSPACE",
    items: [
      { label: "Overview", href: "/", icon: "◫" },
      { label: "Companies", href: "/companies", icon: "▦" },
      { label: "Ownership Explorer", href: "/ownership", icon: "◎" },
      { label: "Business Groups", href: "/groups", icon: "⌘" },
    ],
  },
  {
    section: "INTELLIGENCE",
    items: [
      { label: "Financial Intelligence", href: "/financial", icon: "▥" },
      { label: "Global Corporate Map", href: "/map", icon: "◇" },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-border bg-surface">
      <div className="flex h-20 items-center gap-3 border-b border-border px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xl font-semibold text-white">
          C
        </div>

        <div>
          <h1 className="text-base font-semibold tracking-tight text-foreground">
            Corporate Atlas
          </h1>
          <p className="text-xs text-muted">Corporate Intelligence</p>
        </div>
      </div>

      <div className="px-4 py-6">
        <div className="mb-3 px-3 text-[10px] font-semibold tracking-[0.16em] text-muted">
          NAVIGATION
        </div>

        <nav className="space-y-7">
          {navigation.map((group) => (
            <div key={group.section}>
              <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.14em] text-muted">
                {group.section}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-accent-soft hover:text-accent"
                  >
                    <span className="w-5 text-center text-base">
                      {item.icon}
                    </span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className="mt-auto border-t border-border p-4">
        <div className="rounded-xl bg-background p-3">
          <p className="text-xs font-medium text-foreground">
            Research Workspace
          </p>
          <p className="mt-1 text-[11px] leading-5 text-muted">
            Explore corporate structures and connected business intelligence.
          </p>
        </div>
      </div>
    </aside>
  );
}