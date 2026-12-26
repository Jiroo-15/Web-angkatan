import SplitHeading from "./SplitHeading";
import PixelCard from "./PixelCard";

export default function AnnouncementsSection({ announcements, onSelectItem }) {
  return (
    <section id="info" className="border-t border-zinc-300 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              01 / Update
            </p>
            <SplitHeading
              text="Pengumuman Terbaru"
              className="mt-2 text-3xl font-bold tracking-tight"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {announcements.map((item, idx) => (
            <PixelCard
              key={item.id}
              index={idx}
              className="flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span className="font-medium text-zinc-800">{item.tag}</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {item.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectItem(item)}
                className="mt-6 w-fit cursor-pointer border-b-2 border-zinc-950 pb-0.5 text-sm font-semibold hover:text-zinc-600"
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