import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type Mode = "idle" | "link" | "label";

/**
 * The site's cursor (mouse and trackpad only): a small blue square that
 * follows exactly, and a thin square frame that trails it.
 *  - over a link or button the frame opens up and turns blue;
 *  - over anything with data-cursor="word" it becomes a blue tile with that word;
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
  const fx = useSpring(x, { stiffness: 520, damping: 42, mass: 0.6 });
  const fy = useSpring(y, { stiffness: 520, damping: 42, mass: 0.6 });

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
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      root.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [on, x, y]);

  if (!on) return null;

  const size = mode === "label" ? 68 : mode === "link" ? 46 : 26;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[200]">
      {/* the trailing frame */}
      <motion.div
        style={{ x: fx, y: fy }}
        className="absolute left-0 top-0"
      >
        <motion.div
          animate={{
            width: size,
            height: size,
            opacity: shown ? 1 : 0,
            scale: down ? 0.85 : 1,
            rotate: mode === "link" ? 45 : 0,
            backgroundColor: mode === "label" ? "var(--blue)" : mode === "link" ? "color-mix(in srgb, var(--blue) 12%, transparent)" : "rgba(0,0,0,0)",
            borderColor: mode === "idle" ? "color-mix(in srgb, var(--fg) 35%, transparent)" : "var(--blue)",
          }}
          transition={{ type: "spring", stiffness: 420, damping: 32, opacity: { duration: 0.2 } }}
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center border"
        >
          <motion.span
            animate={{ opacity: mode === "label" ? 1 : 0, scale: mode === "label" ? 1 : 0.6 }}
            transition={{ duration: 0.2 }}
            className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white"
          >
            {label}
          </motion.span>
        </motion.div>
      </motion.div>

      {/* the dot: exact position */}
      <motion.div style={{ x, y }} className="absolute left-0 top-0">
        <motion.div
          animate={{ scale: shown && mode === "idle" ? 1 : 0, opacity: shown ? 1 : 0 }}
          transition={{ duration: 0.18 }}
          className="h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 bg-blue"
        />
      </motion.div>
    </div>
  );
}
