export default function QuickLinksStrip({ links = [] }) {
  return (
    <section
      aria-label="Tautan cepat"
      className="relative z-20 overflow-x-clip border-y-2 border-zinc-950 bg-[#f4f3ef]  "
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y-2 divide-zinc-950 sm:grid-cols-2 sm:divide-x-2 sm:divide-y-0 lg:grid-cols-4">
        {links.map((link, idx) => (
          <a
            key={link.label ?? idx}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className="group flex min-w-0 items-center justify-between gap-3 bg-white px-5 py-4 text-xs font-bold uppercase tracking-[0.14em] text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-[#f4f3ef]"
          >
            <span className="truncate">{link.label}</span>
            <span
              aria-hidden="true"
              className="shrink-0 font-mono text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}