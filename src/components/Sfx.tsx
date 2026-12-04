import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { INTERACTIVE, sfx } from "../lib/sfx";

/**
 * Wires the interaction sounds (src/lib/sfx.ts) to the page:
 *  - sliding onto a link, button or tagged item ticks;
 *  - pressing one plays a soft pluck; grabbing a [data-cursor="drag"] item thuds;
 *  - changing page breathes.
 * Games ([data-native-cursor]) keep their own sound world.
 */
export function Sfx() {
  const { pathname } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    let over: Element | null = null;
    const skip = (t: Element) => !!t.closest("[data-native-cursor]");

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const t = e.target as Element | null;
      if (!t || skip(t)) {
        over = null;
        return;
      }
      const tagged = t.closest("[data-cursor]");
      const el = tagged ?? t.closest(INTERACTIVE);
      if (el === over) return; // still on the same thing
      over = el;
      if (!el) return;
      if (tagged) sfx.hoverTagged();
      else sfx.hover();
    };

    const onDown = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t || skip(t)) return;
      if (t.closest("[data-cursor='drag']")) return sfx.grab();
      if (t.closest(INTERACTIVE) || t.closest("[data-cursor]")) sfx.click();
    };

    const onUp = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (t && !skip(t) && t.closest("[data-cursor='drag']")) sfx.release();
    };

    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    return () => {
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    sfx.page();
  }, [pathname]);

  return null;
}
