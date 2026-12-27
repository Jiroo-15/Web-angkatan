import SplitHeading from "./SplitHeading";
import PixelCard from "./PixelCard";

export default function LombaShowcase({ items = [], onSelectItem }) {
  return (
    <section id="lomba" className="border-t border-zinc-300 bg-[#f4f3ef] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Kompetisi
            </p>
            <SplitHeading
              text="Informasi & Poster Lomba"
              className="mt-2 text-3xl font-bold tracking-tight"
            />
          </div>
          <span className="font-mono text-xs text-zinc-500">
            {items.length} LOMBA
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <PixelCard
              key={item.id ?? idx}
              index={idx}
              className="flex h-full flex-col justify-between rounded-2xl border border-zinc-300 bg-white p-5 transition-colors hover:border-zinc-900"
            >
              <div>
                <div
                  className={`flex aspect-[4/3] items-end rounded-xl p-4 ${item.color ?? "bg-zinc-200"}`}
                >
                  {item.date && (
                    <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-zinc-900">
                      {item.date}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                  <span className="font-mono font-semibold text-zinc-900">
                    {item.id}
                  </span>
                  <span>Klik untuk detail</span>
                </div>

                <h3 className="mt-2 text-xl font-semibold text-zinc-950">
                  {item.title}
                </h3>

                {item.summary && (
                  <p className="mt-1.5 text-sm text-zinc-600">
                    {item.summary}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelectItem?.(item)}
                className="mt-5 w-full cursor-pointer rounded-xl border border-zinc-900 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white"
              >
                Lihat Detail
              </button>
            </PixelCard>
          ))}
        </div>
      </div>
    </section>
  );
}