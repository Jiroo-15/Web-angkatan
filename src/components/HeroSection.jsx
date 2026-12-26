import valleyDay from "../assets/valley-day.png"

export default function HeroSection() {
  return (
    <section 
      id="beranda" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <img
        src={valleyDay}
        alt="Lembah pixel art siang hari"
        className="pixel-img pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
      />
      <div className="relative z-10 mx-auto flex min-h-[620px] max-w-5xl flex-col items-center justify-center px-6 pt-24 pb-28 text-center md:min-h-[700px] md:pt-28">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-zinc-950/85 drop-shadow-[0_1px_0_rgba(244,243,239,0.9)]">
          Portal Informasi Resmi Fasilkom 26
        </p>

        <h1 className="max-w-4xl text-4xl font-black leading-[1.05] tracking-tight text-zinc-950 drop-shadow-[0_2px_0_rgba(244,243,239,0.9)] sm:text-6xl md:text-7xl">
          <span className="block">WELCOME</span>
          <span className="mt-1 inline-block border-b-4 border-zinc-950 whitespace-nowrap">
            CompSci Gen 26
          </span>
        </h1>

        <p className="mt-5 max-w-xl text-sm font-semibold leading-relaxed text-zinc-900 drop-shadow-[0_1px_0_rgba(244,243,239,0.9)] sm:text-base md:text-lg">
          Kumpulan tautan penting, pengumuman terbaru, informasi lombaa, rekam jejak kegiatan
          kita selama di fasilkom, dan lain sebagainya.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#lomba"
            className="border-2 border-zinc-950 bg-zinc-950 px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0px_#18181b] transition-transform hover:-translate-y-0.5"
          >
            Lihat Info Lomba ↓
          </a>
          <a
            href="#info"
            className="border-2 border-zinc-950 bg-[#f4f3ef] px-5 py-2.5 text-sm font-bold text-zinc-950 shadow-[3px_3px_0px_#18181b] transition-transform hover:-translate-y-0.5"
          >
            Lihat Pengumuman
          </a>
          <a
            href="#galeri"
            className="border-2 border-zinc-950 bg-[#f4f3ef] px-5 py-2.5 text-sm font-bold text-zinc-950 shadow-[3px_3px_0px_#18181b] transition-transform hover:-translate-y-0.5"
          >
            Cek Galeri
          </a>
        </div>
      </div>
    </section>
  );
}