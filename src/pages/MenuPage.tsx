import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GlobalWatermark from "@/components/GlobalWatermark";
import { menuDishes } from "@/data/menuDishes";

const MenuPage = () => {
  const [active, setActive] = useState<number | null>(null);
  const total = menuDishes.length;
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + total) % total)),
    [total],
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % total)),
    [total],
  );

  useEffect(() => {
    document.title = "Menyu - Vooy Obed";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, prev, next]);

  const dish = active === null ? null : menuDishes[active];

  return (
    <div className="min-h-screen flex flex-col">
      <GlobalWatermark />
      <Header solid hideOrder />

      <main className="relative z-10 flex-1 pt-28 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-14">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Bizning <span className="text-primary">Menyu</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              {total} xil taom. Rasmni kattalaştirib köriş uçun ustiga bosing.
            </p>
          </div>

          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 max-w-7xl mx-auto">
            {menuDishes.map((d, i) => (
              <li key={d.slug}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="group block w-full overflow-hidden rounded-xl sm:rounded-2xl bg-card shadow-md hover:shadow-xl transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label={`${d.name} - kattalaştiriş`}
                >
                  <img
                    src={`/menu/${d.slug}-sm.webp`}
                    alt={d.name}
                    width={480}
                    height={600}
                    loading={i < 4 ? "eager" : "lazy"}
                    decoding="async"
                    className="w-full h-auto aspect-[1122/1402] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <Footer />

      {dish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dish.name}
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-lg flex flex-col animate-in fade-in-0"
          onClick={close}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
          }}
        >
          {/* Yuqori panel: nomi va yopiş */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 shrink-0">
            <p className="text-white font-semibold truncate">{dish.name}</p>
            <button
              type="button"
              onClick={close}
              aria-label="Yopiş"
              className="shrink-0 rounded-full bg-white/15 hover:bg-white/25 p-2 text-white"
            >
              <X size={24} />
            </button>
          </div>

          {/* Rasm */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center px-3 sm:px-20">
            <img
              key={dish.slug}
              src={`/menu/${dish.slug}.webp`}
              alt={dish.name}
              className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            {/* Kompyuterda yon strelkalar */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Oldingi"
              className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-primary text-primary-foreground shadow-lg p-3 hover:opacity-90"
            >
              <ChevronLeft size={30} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Keyingi"
              className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-primary text-primary-foreground shadow-lg p-3 hover:opacity-90"
            >
              <ChevronRight size={30} />
            </button>
          </div>

          {/* Pastki panel: telefonda strelkalar va hisoblagiç */}
          <div className="flex items-center justify-center gap-6 px-4 py-4 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Oldingi"
              className="sm:hidden rounded-full bg-primary text-primary-foreground shadow-lg p-3 active:scale-95 transition-transform"
            >
              <ChevronLeft size={28} />
            </button>
            <p className="text-white/80 text-sm tabular-nums min-w-[4rem] text-center">
              {active! + 1} / {total}
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Keyingi"
              className="sm:hidden rounded-full bg-primary text-primary-foreground shadow-lg p-3 active:scale-95 transition-transform"
            >
              <ChevronRight size={28} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuPage;
