import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type Mode = "idle" | "link" | "label";

/** The redrawn pointer: a sharp triangle with a notched tail. Tip at (2, 2). */
const ARROW = "M2 2 L2 21 L7.4 16.2 L11.2 24.6 L14.6 23 L10.9 14.8 L18.4 14.4 Z";

/**
 * The site's cursor (mouse and trackpad only): a redrawn arrow in the site
 * blue, with a blurred blue echo trailing behind it (the site's haze).
 *  - over a link or button the arrow tilts in and the haze swells;
 *  - over anything with data-cursor="word" a small tag with that word rides beside it;
 *  - inside [data-native-cursor] (the games) and over embedded players it steps
 *    aside and the system cursor comes back.
 */
export function Cursor() {
  const [on, setOn] = useState(false);
  const [shown, setShown] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState("");
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // the haze lags a little behind the arrow
  const hx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const hy = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });
  // the tag follows a touch more loosely still
  const tx = useSpring(x, { stiffness: 380, damping: 32 });
  const ty = useSpring(y, { stiffness: 380, damping: 32 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setOn(fine.matches);
    sync();
    fine.addEventListener("change", sync);
    return () => fine.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    root.classList.add("custom-cursor");

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as Element | null;
      if (!t || t.closest("[data-native-cursor]") || t.tagName === "IFRAME") {
        setShown(false);
        return;
      }
      setShown(true);
      const tagged = t.closest<HTMLElement>("[data-cursor]");
      if (tagged) {
        setMode("label");
        setLabel(tagged.dataset.cursor ?? "");
      } else if (t.closest("a, button, [role='link'], [role='button'], label, select, summary")) {
        setMode("link");
      } else {
        setMode("idle");
      }
    };
    const leave = () => setShown(false);
    const press = () => setDown(true);
    const release = () => setDown(false);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", move, { passive: true });
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    root.addEventListener("mouseleave", leave);
    return () => {
      root.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      root.removeEventListener("mouseleave", leave);
    };
  }, [on, x, y]);

  if (!on) return null;

  const active = mode !== "idle";
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[200]">
      {/* haze: a blurred blue echo of the arrow, trailing */}
      <motion.div style={{ x: hx, y: hy }} className="absolute left-0 top-0">
        <motion.svg
          viewBox="0 0 24 28"
          width={18}
          height={21}
          animate={{ opacity: shown ? (active ? 0.75 : 0.45) : 0, scale: active ? 1.9 : 1.35, rotate: active ? -14 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 24, opacity: { duration: 0.25 } }}
          style={{ originX: "1.5px", originY: "1.5px" }}
          className="-translate-x-[1.5px] -translate-y-[1.5px] overflow-visible blur-[5px]"
        >
          <path d={ARROW} fill="var(--blue)" />
        </motion.svg>
      </motion.div>

      {/* the arrow itself: exact, tip on the pointer */}
      <motion.div style={{ x, y }} className="absolute left-0 top-0">
        <motion.svg
          viewBox="0 0 24 28"
          width={18}
          height={21}
          animate={{ opacity: shown ? 1 : 0, scale: down ? 0.82 : active ? 1.12 : 1, rotate: active ? -14 : 0 }}
          transition={{ type: "spring", stiffness: 520, damping: 26, opacity: { duration: 0.15 } }}
          style={{ originX: "1.5px", originY: "1.5px" }}
          className="-translate-x-[1.5px] -translate-y-[1.5px] overflow-visible"
        >
          <path d={ARROW} fill="var(--blue)" stroke="var(--bg)" strokeWidth={1.6} strokeLinejoin="round" />
        </motion.svg>
      </motion.div>

      {/* the tag: a small blue sticker riding beside the arrow */}
      <motion.div style={{ x: tx, y: ty }} className="absolute left-0 top-0">
        <motion.span
          animate={{ opacity: shown && mode === "label" ? 1 : 0, scale: shown && mode === "label" ? 1 : 0.4, rotate: -4, x: 17, y: 19 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          style={{ originX: 0, originY: 0 }}
          className="absolute left-0 top-0 block whitespace-nowrap bg-blue px-2 py-1 font-mono text-[10px] font-bold uppercase leading-none tracking-[0.16em] text-white"
        >
          {label}
        </motion.span>
      </motion.div>
    </div>
  );
}
