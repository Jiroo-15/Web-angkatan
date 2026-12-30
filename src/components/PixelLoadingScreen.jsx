import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const SEGMENTS = 12;

export default function PixelLoadingScreen({
  title = "COMPSCI.EXE",
  subtitle = "BOOTING FASILKOM 26 ARCHIVE...",
  durationMs = 1350,
  showOncePerSession = false,
  onFinish,
}) {
  const [visible, setVisible] = useState(() => {
    if (!showOncePerSession || typeof window === "undefined") return true;
    return sessionStorage.getItem("compsci_booted") !== "1";
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      onFinish?.();
      return;
    }

    // Kunci scroll saat layar boot tampil (aman untuk Lenis & body)
    document.documentElement.classList.add("overflow-hidden");
    const start = performance.now();
    let rafId;
    let doneTimer;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / durationMs);
      // Easing patah-patah ala step arcade
      const stepped = Math.min(100, Math.round(ratio * 100));
      setProgress(stepped);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        if (showOncePerSession) {
          sessionStorage.setItem("compsci_booted", "1");
        }
        doneTimer = setTimeout(() => {
          setVisible(false);
          onFinish?.();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(doneTimer);
      document.documentElement.classList.remove("overflow-hidden");
    };
  }, [visible, durationMs, showOncePerSession, onFinish]);

  const filledSegments = Math.round((progress / 100) * SEGMENTS);

  const handleSkip = () => {
    if (showOncePerSession) {
      sessionStorage.setItem("compsci_booted", "1");
    }
    setProgress(100);
    setVisible(false);
    onFinish?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="pixel-boot-loader"
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#f4f3ef] p-6"
        >
          {/* Pola dot/grid pixel halus */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(#18181b 1px, transparent 1px)",
              backgroundSize: "12px 12px",
            }}
          />

          <div className="relative w-full max-w-md border-2 border-zinc-950 bg-white shadow-[8px_8px_0px_#18181b]">
            {/* Title bar ala jendela retro */}
            <div className="flex items-center justify-between border-b-2 border-zinc-950 bg-zinc-950 px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-[#f4f3ef]">
              <span>{title}</span>
              <button
                type="button"
                onClick={handleSkip}
                className="cursor-pointer border border-[#f4f3ef]/60 px-2 py-0.5 text-[10px] hover:bg-[#f4f3ef] hover:text-zinc-950"
              >
                SKIP
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  {subtitle}
                </p>
                <p className="mt-2 text-2xl font-black uppercase tracking-tight text-zinc-950">
                  LOADING {String(progress).padStart(3, "0")}%
                  <span className="ml-1 inline-block animate-pulse">_</span>
                </p>
              </div>

              {/* Bar kotak-kotak berbasis segmen */}
              <div
                className="grid gap-1.5 border-2 border-zinc-950 bg-[#f4f3ef] p-2"
                style={{
                  gridTemplateColumns: `repeat(${SEGMENTS}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: SEGMENTS }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-5 border border-zinc-950 transition-colors duration-75 ${
                      i < filledSegments ? "bg-zinc-950" : "bg-white"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between font-mono text-[11px] uppercase text-zinc-600">
                <span>MEM: 640K OK</span>
                <span>{progress < 100 ? "MOUNTING ASSETS" : "READY"}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}