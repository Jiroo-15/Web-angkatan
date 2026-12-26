import { useEffect, useRef, useState } from "react";
import SplitHeading from "./SplitHeading";
import PixelCard from "./PixelCard";

export default function LombaShowcase({ items, onSelectItem }) {
  const railRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);

  const syncScrollState = () => {
    const el = railRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);

    if (maxScroll > 0 && el.scrollLeft >= maxScroll - 4) {
      setActiveIndex(items.length - 1);
      return;
    }

    const cards = Array.from(el.children);
    if (!cards.length) return;

    const center = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let minDiff = Infinity;

    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const diff = Math.abs(cardCenter - center);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  };

  const scrollByCard = (direction) => {
    const el = railRef.current;
    if (!el) return;

    const firstCard = el.firstElementChild;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 24 : 360;
    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;

    syncScrollState();

    const handleWheel = (e) => {
      const canScrollX = el.scrollWidth > el.clientWidth;
      if (!canScrollX) return;

      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const atStart = el.scrollLeft <= 0 && e.deltaY < 0;
        const atEnd =
          Math.ceil(el.scrollLeft + el.clientWidth) >= el.scrollWidth &&
          e.deltaY > 0;

        if (!atStart && !atEnd) {
          e.preventDefault();
          el.scrollLeft += e.deltaY;
        }
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("resize", syncScrollState);

    return () => {
      el.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", syncScrollState);
    };
  }, [items.length]);

  return (
    <section id="lomba" className="border-t border-zinc-300 bg-[#f4f3ef] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Kompetisi
            </p>
            <SplitHeading
              text="Informasi & Poster Lomba"
              className="mt-2 text-3xl font-bold tracking-tight"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-500 md:hidden">
              Swipe atau tekan panah
            </span>
            <span className="hidden text-sm text-zinc-500 md:inline">
              Scroll mouse / panah →
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Lomba sebelumnya"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-900 bg-white text-sm font-medium transition-colors hover:bg-zinc-900 hover:text-white disabled:cursor-not-allowed disabled:border-zinc-300 disabled:text-zinc-400 disabled:hover:bg-white"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Lomba berikutnya"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-900 bg-white text-sm font-medium transition-colors hover:bg-zinc-900 hover:text-white disabled:cursor-not-allowed disabled:border-zinc-300 disabled:text-zinc-400 disabled:hover:bg-white"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div
          ref={railRef}
          onScroll={syncScrollState}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 touch-pan-x overscroll-x-contain"
        >
          {items.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="w-[84vw] shrink-0 cursor-pointer snap-start rounded-2xl border border-zinc-300 bg-white p-5 transition-colors hover:border-zinc-900 sm:w-[360px]"
            >
              <div
                className={`flex aspect-[4/3] items-end rounded-xl p-4 ${item.color}`}
              >
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-zinc-900">
                  {item.date}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                <span className="font-mono font-semibold text-zinc-900">
                  {item.id}
                </span>
                <span>Tap untuk detail</span>
              </div>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm text-zinc-600">{item.summary}</p>
            </article>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Ke lomba ${item.id}`}
                onClick={() => {
                  const el = railRef.current;
                  const card = el?.children[idx];
                  if (el && card) {
                    el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
                  }
                }}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-6 bg-zinc-900"
                    : "w-2 bg-zinc-300 hover:bg-zinc-500"
                }`}
              />
            ))}
          </div>

          <span className="font-mono text-xs text-zinc-500">
            {items[activeIndex]?.id} / {String(items.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}