import SplitHeading from "./SplitHeading";
import PixelCard from "./PixelCard";

export default function GallerySection({ items }) {
  return (
    <section id="galeri" className="border-t border-zinc-300 bg-[#f4f3ef]">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            02 / Dokumentasi
          </p>
          <SplitHeading
            text="Arsip & Galeri Kegiatan"
            className="mt-2 text-3xl font-bold tracking-tight"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, idx) => (
            <PixelCard key={item.id} index={idx} className="p-3">
              <div
                className={`aspect-[4/3] w-full overflow-hidden border-2 border-zinc-950 ${item.color}`}
              />
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="font-medium">{item.title}</span>
                <span className="text-zinc-500">{item.year}</span>
              </div>
            </PixelCard>
          ))}
        </div>
      </div>
    </section>
  );
}