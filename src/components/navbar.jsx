import { useEffect, useState } from "react";

export default function Navbar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastY;

        if (currentY <= 80) {
          setHidden(false);
        } else if (delta > 6) {
          setHidden(true);
        } else if (delta < -6) {
          setHidden(false);
        }

        lastY = currentY;
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-30 px-4 pt-3 transition-transform duration-300 ease-out sm:px-6 ${
        hidden ? "-translate-y-[140%]" : "translate-y-0"
      }`}
    >
      <div className="pointer-events-auto mx-auto flex max-w-5xl items-center justify-between border-2 border-zinc-950 bg-[#f4f3ef]/95 px-4 py-2.5 shadow-[4px_4px_0px_#18181b] backdrop-blur-xs sm:px-6">
        <a
          href="#beranda"
          className="text-sm font-black tracking-tight text-zinc-950 sm:text-base"
        >
          CompSci.exe
        </a>

        <nav className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-zinc-900 sm:gap-6">
          <a href="#beranda" className="transition-colors hover:text-zinc-500">
            Home
          </a>
          <a href="#lomba" className="transition-colors hover:text-zinc-500">
            Lomba
          </a>
          <a href="#info" className="transition-colors hover:text-zinc-500">
            Info
          </a>
          <a href="#galeri" className="transition-colors hover:text-zinc-500">
            Gallery
          </a>
        </nav>
      </div>
    </header>
  );
}