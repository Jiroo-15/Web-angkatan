import { useState } from "react";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const email = "fasilkom26@contoh.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="relative flex min-h-[960px] flex-col justify-between overflow-hidden bg-[#7a6b9e] md:min-h-[1140px]">
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-20 h-4 w-full bg-[#f4f3ef]"
        style={{
          clipPath:
            "polygon(0% 0%, 100% 0%, 100% 35%, 96% 35%, 96% 100%, 92% 100%, 92% 35%, 88% 35%, 88% 100%, 84% 100%, 84% 35%, 80% 35%, 80% 100%, 76% 100%, 76% 35%, 72% 35%, 72% 100%, 68% 100%, 68% 35%, 64% 35%, 64% 100%, 60% 100%, 60% 35%, 56% 35%, 56% 100%, 52% 100%, 52% 35%, 48% 35%, 48% 100%, 44% 100%, 44% 35%, 40% 35%, 40% 100%, 36% 100%, 36% 35%, 32% 35%, 32% 100%, 28% 100%, 28% 35%, 24% 35%, 24% 100%, 20% 100%, 20% 35%, 16% 35%, 16% 100%, 12% 100%, 12% 35%, 8% 35%, 8% 100%, 4% 100%, 4% 35%, 0% 35%)",
        }}
      />

      {/* untuk img footer*/}
      {!imgError && (
        <img
          src="/images/valley-sunset.png"
          alt=""
          aria-hidden="true"
          onError={() => setImgError(true)}
          className="pixel-img pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-bottom"
        />
      )}

      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-20 text-center sm:px-6 md:pt-28">
        <h2 className="font-mono text-5xl font-black leading-[1.12] tracking-tight text-[#141a23] drop-shadow-[0_3px_0_rgba(244,243,239,0.85)] sm:text-7xl md:text-8xl">
          <span className="block">need</span>
          <span className="block">contact?</span>
          <span className="mt-5 inline-block rounded-md border-2 border-[#09090b] bg-[#141a23] px-8 py-3 text-[#f4f3ef] shadow-[7px_7px_0px_#09090b] sm:px-10 sm:py-4">
            say hi.
          </span>
        </h2>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-between px-4 pt-14 pb-10 sm:px-6 sm:pb-12">
        <div className="my-auto w-full max-w-lg border-2 border-zinc-950 bg-[#f4f3ef] p-7 text-center text-zinc-950 shadow-[7px_7px_0px_#09090b] sm:p-8">
          <p className="text-sm leading-relaxed text-zinc-800 sm:text-base">
            Punya info lomba, revisi jadwal, atau masukan buat angkatan? Kirim
            catatan singkat ke kontak di bawah.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#info"
              className="border-2 border-zinc-950 bg-[#65a30d] px-5 py-2.5 text-xs font-bold text-zinc-950 shadow-[3px_3px_0px_#09090b] transition-transform hover:-translate-y-0.5 sm:text-sm"
            >
              form aspirasi →
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="border-2 border-zinc-950 bg-[#141a23] px-5 py-2.5 text-xs font-bold text-white shadow-[3px_3px_0px_#09090b] transition-transform hover:-translate-y-0.5 sm:text-sm"
            >
              {copied ? "copied!" : "copy email"}
            </button>
          </div>

          <a
            href={`mailto:${email}`}
            className="mt-5 inline-block border-b-2 border-zinc-950 text-xs font-semibold text-zinc-900 hover:text-zinc-600 sm:text-sm"
          >
            {email}
          </a>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t-2 border-zinc-950/80 pt-4 text-xs font-bold uppercase tracking-wider text-zinc-900">
            <a href="#beranda" className="hover:underline">
              instagram
            </a>
            <span>·</span>
            <a href="#lomba" className="hover:underline">
              github
            </a>
            <span>·</span>
            <a href="#galeri" className="hover:underline">
              drive
            </a>
          </div>
        </div>

        <div className="mt-12 flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 border-2 border-zinc-950 bg-[#f4f3ef] px-6 py-4 text-xs font-bold text-zinc-950 shadow-[5px_5px_0px_#09090b] sm:text-sm">
          <span>made for fasilkom 26 · 2026</span>
          <a href="#beranda" className="hover:underline">
            back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}