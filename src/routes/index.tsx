import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { slides } from "@/components/deck/slides";

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { slide?: number } => {
    const n = Number(s["slide"]);
    return Number.isFinite(n) && n >= 1 ? { slide: Math.floor(n) } : {};
  },
  head: () => ({
    meta: [
      { title: "Սասունցի Դավիթը մաթեմատիկայի մեջ — պրեզենտացիա" },
      { name: "description", content: "Սասնա ծռեր էպոսը թվերի, երկրաչափության և տրամաբանության լեզվով" },
      { property: "og:title", content: "Սասունցի Դավիթը մաթեմատիկայի մեջ" },
      { property: "og:description", content: "Անիմացիոն 3D պրեզենտացիա" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Deck,
});

function Deck() {
  const { slide = 1 } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const idx = Math.min(Math.max(slide, 1), slides.length) - 1;
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const go = useCallback((i: number) => {
    const n = Math.min(Math.max(i, 0), slides.length - 1);
    void navigate({ search: { slide: n + 1 }, replace: true });
  }, [navigate]);

  useEffect(() => {
    const el = boxRef.current; if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(el.clientWidth / 1920, el.clientHeight / 1080)));
    ro.observe(el); return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); go(idx + 1); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) go(idx - 1);
      if (e.key === "f" || e.key === "F5") { e.preventDefault(); void document.documentElement.requestFullscreen?.(); }
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [idx, go]);
  const s = slides[idx];
  useEffect(() => { if (s) document.title = `${idx + 1}/${slides.length} — ${s.title}`; }, [idx, s]);
  const touch = useRef(0);
  if (!s) return null;
  const C = s.C;

  return (
    <div className="flex h-screen flex-col bg-night text-foreground">
      <div ref={boxRef} className="relative flex-1 overflow-hidden"
        onTouchStart={(e) => { touch.current = e.touches[0]?.clientX ?? 0; }}
        onTouchEnd={(e) => { const dx = (e.changedTouches[0]?.clientX ?? 0) - touch.current; if (Math.abs(dx) > 50) go(dx < 0 ? idx + 1 : idx - 1); }}>
        <div className="absolute left-1/2 top-1/2" style={{ width: 1920, height: 1080, marginLeft: -960, marginTop: -540, transform: `scale(${scale})` }}>
          <AnimatePresence mode="wait">
            <motion.div key={idx} initial={{ opacity: 0, rotateY: -12, scale: 0.96 }} animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: 12, scale: 0.96 }} transition={{ duration: 0.6 }} style={{ transformPerspective: 2000 }}>
              <C />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="flex items-center justify-center gap-3 py-3 text-sm">
        <button onClick={() => go(idx - 1)} className="rounded-full px-4 py-1 text-gold hover:bg-gold/10">← Նախորդ</button>
        {slides.map((x, i) => (
          <button key={x.title} aria-label={`Սլայդ ${i + 1}`} onClick={() => go(i)}
            className={`h-2 rounded-full transition-all ${i === idx ? "w-8 bg-gold" : "w-2 bg-gold/30"}`} />
        ))}
        <button onClick={() => go(idx + 1)} className="rounded-full px-4 py-1 text-gold hover:bg-gold/10">Հաջորդ →</button>
        <button onClick={() => void document.documentElement.requestFullscreen?.()} className="ml-4 rounded-full border border-gold/40 px-4 py-1 text-gold hover:bg-gold/10">⛶ Ցուցադրել</button>
      </div>
    </div>
  );
}
