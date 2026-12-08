"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const SIZE = 560;
const HALF = SIZE / 2;

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const getSnapshot = () => window.matchMedia(QUERY).matches;
const getServerSnapshot = () => false;

/**
 * P12: under a fine pointer the engineering grid brightens within a 280px radius of the cursor.
 * Sits inside the hero (its parent) and listens there. Renders nothing on touch or with reduced motion.
 * The spotlight's grid is registered to the base grid, so the lines line up to the pixel.
 */
export function HeroGrid({ mask }: { mask: string }) {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const rootRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const spot = spotRef.current;
    const host = root?.parentElement;
    if (!enabled || !root || !spot || !host) return;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    let placed = false;

    const paint = () => {
      spot.style.transform = `translate3d(${x - HALF}px, ${y - HALF}px, 0)`;
      spot.style.backgroundPosition = `${-(x - HALF)}px ${-(y - HALF)}px`;
    };
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      if (Math.abs(tx - x) < 0.5 && Math.abs(ty - y) < 0.5) {
        x = tx;
        y = ty;
        paint();
        raf = 0;
        return;
      }
      paint();
      raf = requestAnimationFrame(tick);
    };
    const target = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!placed) {
        x = tx;
        y = ty;
        placed = true;
        paint();
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const enter = (e: PointerEvent) => {
      target(e);
      spot.dataset.active = "true";
    };
    const leave = () => {
      spot.dataset.active = "false";
      placed = false;
    };

    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointermove", target);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointermove", target);
      host.removeEventListener("pointerleave", leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <div
        ref={spotRef}
        data-active="false"
        className="bg-grid-hot grid-spot absolute top-0 left-0"
        style={{
          width: SIZE,
          height: SIZE,
          maskImage: "radial-gradient(circle closest-side, #000, transparent)",
          WebkitMaskImage: "radial-gradient(circle closest-side, #000, transparent)",
        }}
      />
    </div>
  );
}
