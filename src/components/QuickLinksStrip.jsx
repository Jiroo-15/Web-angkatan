export default function QuickLinksStrip({ links }) {
  return (
    <section className="border-y border-zinc-300 bg-[#efede7]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-zinc-300 md:grid-cols-4 md:divide-y-0">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="flex items-center justify-between px-6 py-5 text-sm font-medium transition-colors hover:bg-zinc-900 hover:text-white"
          >
            <span>{link.label}</span>
            <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}