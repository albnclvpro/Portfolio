"use client";

import { motion, useAnimationFrame, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

interface TileState {
  active: boolean;
  paused: boolean;
}

interface OrbitProps<T> {
  items: readonly T[];
  label: string;
  getKey: (item: T) => string;
  getLabel: (item: T) => string;
  /** Presentational preview; interaction is handled by the tile's button. */
  renderTile: (item: T, state: TileState) => ReactNode;
  renderDetail: (item: T) => ReactNode;
  detailActionLabel?: string;
}

const preference = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (notify: () => void) => {
  const media = window.matchMedia(preference);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const readMotion = () => window.matchMedia(preference).matches;
const serverMotion = () => true;
const wrap = (index: number, count: number) => count ? ((index % count) + count) % count : 0;
const controlClass = "min-h-11 rounded-lg border border-border bg-card px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50";

function Tile({ angle, offset, radius, orbit, active, label, children, buttonRef, onSelect, expanded, detailId, detailActionLabel }: {
  angle: MotionValue<number>;
  offset: number;
  radius: number;
  orbit: boolean;
  active: boolean;
  label: string;
  children: ReactNode;
  buttonRef: (node: HTMLButtonElement | null) => void;
  onSelect: (timeStamp: number) => void;
  expanded: boolean;
  detailId: string;
  detailActionLabel?: string;
}) {
  const radians = (rotation: number) => (offset - rotation) * Math.PI / 180;
  const x = useTransform(angle, (rotation) => Math.sin(radians(rotation)) * radius);
  const y = useTransform(angle, (rotation) => Math.cos(radians(rotation)) * 56);
  const scale = useTransform(angle, (rotation) => 0.65 + 0.35 * (Math.cos(radians(rotation)) + 1) / 2);
  const opacity = useTransform(angle, (rotation) => 0.45 + 0.55 * (Math.cos(radians(rotation)) + 1) / 2);
  const rotateY = useTransform(angle, (rotation) => -Math.sin(radians(rotation)) * 18);
  const zIndex = useTransform(angle, (rotation) => Math.round(100 + Math.cos(radians(rotation)) * 50));

  return (
    <motion.div
      data-orbit-tile
      aria-hidden={!active}
      className={orbit ? "absolute left-1/2 top-1/2 w-[min(300px,calc(100%-16px))]" : "relative w-[min(300px,calc(100%-16px))] shrink-0 snap-center"}
      style={orbit ? { x, y, scale, opacity, rotateY, zIndex, transformOrigin: "0 0", transformPerspective: 900 } : undefined}
    >
      <div className={orbit ? "-translate-x-1/2 -translate-y-1/2" : undefined}>
        <div className={`relative overflow-hidden rounded-xl border bg-card ${active ? "border-primary" : "border-border"}`}>
          {/* One accessible button per preview, without nested animation controls. */}
          <div inert className="[&_button]:hidden">{children}</div>
          <button
            ref={buttonRef}
            type="button"
            tabIndex={active ? 0 : -1}
            aria-label={active ? detailActionLabel ? `${detailActionLabel} : ${label}` : `Ouvrir ${label}` : `Afficher ${label}`}
            aria-expanded={active ? expanded : undefined}
            aria-controls={active && expanded ? detailId : undefined}
            onClick={(event) => onSelect(event.timeStamp)}
            className="absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
          >
            <span className="sr-only">{active ? detailActionLabel ?? "Voir les détails" : "Passer devant"}</span>
          </button>
          <p aria-hidden="true" className="px-2 py-3 text-center text-xs text-primary-ink">{active ? detailActionLabel ?? "Voir les détails" : "Passer devant"}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Orbit<T>({ items, label, getKey, getLabel, renderTile, renderDetail, detailActionLabel }: OrbitProps<T>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const focusNext = useRef(false);
  const pointer = useRef<{ x: number; y: number; angle: number; dragged: boolean } | null>(null);
  const manual = useRef<{ from: number; to: number; elapsed: number; focus: boolean } | null>(null);
  const speed = useRef(0);
  const lastSwipe = useRef(-Infinity);
  const detailId = useId();
  const inView = useInView(rootRef, { amount: 0.2 });
  const reducedMotion = useReducedMotion();
  // The server snapshot keeps hydration static; the subscription also handles live changes.
  const mediaReduced = useSyncExternalStore(subscribeMotion, readMotion, serverMotion);
  const orbit = reducedMotion === false && !mediaReduced;
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [radius, setRadius] = useState(150);
  const [detailKey, setDetailKey] = useState<string | null>(null);
  const active = wrap(front, items.length);
  const step = items.length ? 360 / items.length : 360;
  const detail = items.find((item) => getKey(item) === detailKey);
  const angle = useMotionValue(0);

  useEffect(() => {
    const target = stageRef.current;
    if (!target) return;
    const observer = new ResizeObserver(([entry]) => setRadius(Math.min(340, entry.contentRect.width * 0.48)));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useMotionValueEvent(angle, "change", (value) => {
    const nearest = wrap(Math.round(value / step), items.length);
    if (nearest !== active) setFront(nearest);
  });

  useEffect(() => {
    if (!orbit) { manual.current = null; speed.current = 0; }
  }, [orbit]);

  useAnimationFrame((_time, delta) => {
    if (!orbit || items.length < 2) return;
    // Cap elapsed time so a hidden tab cannot produce a jump on returning.
    const elapsed = Math.min(delta, 50);
    if (pointer.current) { speed.current = 0; return; }
    const transition = manual.current;
    if (transition) {
      speed.current = 0;
      transition.elapsed += elapsed;
      const progress = Math.min(1, transition.elapsed / 600);
      const eased = (1 - Math.cos(Math.PI * progress)) / 2;
      angle.set(transition.from + (transition.to - transition.from) * eased);
      if (progress === 1) {
        manual.current = null;
        if (transition.focus) buttons.current[wrap(Math.round(transition.to / step), items.length)]?.focus({ preventScroll: true });
      }
      return;
    }
    if (!inView || paused || hovered || focused || detailKey !== null) { speed.current = 0; return; }
    speed.current += (1 - speed.current) * (1 - Math.exp(-elapsed / 250));
    angle.set(angle.get() + elapsed * (360 / 35000) * speed.current);
  });

  useEffect(() => {
    if (!orbit) {
      const tile = buttons.current[active]?.closest<HTMLElement>("[data-orbit-tile]");
      const stage = stageRef.current;
      if (tile && stage) stage.scrollTo({ left: Math.max(0, tile.offsetLeft - (stage.clientWidth - tile.offsetWidth) / 2), behavior: "instant" });
    }
    const focusedTile = document.activeElement?.closest("[data-orbit-tile]");
    if (focusNext.current || (focusedTile && rootRef.current?.contains(focusedTile))) {
      buttons.current[active]?.focus({ preventScroll: true });
      focusNext.current = false;
    }
  }, [active, orbit]);

  useEffect(() => {
    if (detailKey !== null) detailRef.current?.focus({ preventScroll: true });
  }, [detailKey]);

  const stop = () => {
    manual.current = null;
    speed.current = 0;
  };
  const settle = (target: number, focus = false) => {
    setDetailKey(null);
    speed.current = 0;
    if (orbit) manual.current = { from: angle.get(), to: target, elapsed: 0, focus };
    else {
      manual.current = null;
      focusNext.current = focus;
      angle.set(target);
      if (focus && wrap(Math.round(target / step), items.length) === active) buttons.current[active]?.focus({ preventScroll: true });
    }
  };
  const go = (delta: number, focus = false) => {
    settle((Math.round(angle.get() / step) + delta) * step, focus);
  };
  const select = (index: number, focus = false) => {
    // Choose the closest equivalent angle, including across the end of the ring.
    settle(index * step + 360 * Math.round((angle.get() - index * step) / 360), focus);
  };
  const close = () => {
    setDetailKey(null);
    buttons.current[active]?.focus({ preventScroll: true });
  };

  if (!items.length) return null;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carrousel"
      aria-label={label}
      tabIndex={0}
      className="min-w-0 max-w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") { stop(); setHovered(true); } }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocusCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) stop();
        setFocused(true);
      }}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && detailKey !== null) { event.preventDefault(); close(); return; }
        if (detailKey !== null || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          go(event.key === "ArrowRight" ? 1 : -1, !!(event.target as HTMLElement).closest("[data-orbit-tile]"));
        }
      }}
    >
      <div
        ref={stageRef}
        className={orbit ? "relative isolate h-[480px] overflow-hidden" : "relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 py-4"}
        style={{ touchAction: "pan-y" }}
        onPointerDown={(event) => {
          if (event.pointerType === "mouse") return;
          stop();
          pointer.current = { x: event.clientX, y: event.clientY, angle: angle.get(), dragged: false };
        }}
        onPointerMove={(event) => {
          const start = pointer.current;
          if (!start || !orbit) return;
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          if (!start.dragged && (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(dy))) return;
          start.dragged = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          angle.set(start.angle - dx * 180 / (Math.PI * Math.max(radius, 1)));
        }}
        onPointerCancel={(event) => {
          const dragged = pointer.current?.dragged;
          pointer.current = null;
          if (dragged) {
            lastSwipe.current = event.timeStamp;
            settle(Math.round(angle.get() / step) * step);
          }
        }}
        onPointerUp={(event) => {
          const start = pointer.current;
          pointer.current = null;
          if (!start) return;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
          if (orbit) {
            if (start.dragged) {
              lastSwipe.current = event.timeStamp;
              settle(Math.round(angle.get() / step) * step, !!document.activeElement?.closest("[data-orbit-tile]"));
            }
            return;
          }
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
          lastSwipe.current = event.timeStamp;
          go(dx < 0 ? 1 : -1, !!document.activeElement?.closest("[data-orbit-tile]"));
        }}
      >
        {items.map((item, index) => (
          <Tile
            key={getKey(item)}
            angle={angle}
            offset={index * 360 / items.length}
            radius={radius}
            orbit={orbit}
            active={index === active}
            label={getLabel(item)}
            expanded={detailKey === getKey(item)}
            detailId={detailId}
            detailActionLabel={detailActionLabel}
            buttonRef={(node) => { buttons.current[index] = node; }}
            onSelect={(timeStamp) => {
              if (timeStamp - lastSwipe.current < 400) return;
              if (index === active) { stop(); setDetailKey(getKey(item)); }
              else select(index, true);
            }}
          >
            {renderTile(item, { active: index === active, paused })}
          </Tile>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 py-3">
        <button type="button" className={controlClass} aria-label={`Précédent : ${label}`} disabled={items.length < 2} onClick={() => go(-1)}>Précédent</button>
        <span className="min-w-10 text-center font-mono text-xs" aria-live={paused || focused || hovered || !orbit ? "polite" : "off"} aria-atomic="true">{active + 1} / {items.length}</span>
        <button type="button" className={controlClass} aria-label={`Suivant : ${label}`} disabled={items.length < 2} onClick={() => go(1)}>Suivant</button>
        <button type="button" className={controlClass} aria-label={`${paused ? "Reprendre" : "Mettre en pause"} : ${label}`} aria-pressed={paused} onClick={() => { stop(); setPaused((value) => !value); }}>{paused ? "Reprendre" : "Pause"}</button>
      </div>
      {items.length <= 8 && (
        <div className="flex flex-wrap justify-center" aria-label="Choisir une tuile">
          {items.map((item, index) => (
            <button key={getKey(item)} type="button" className="flex size-11 items-center justify-center rounded focus-visible:outline-2 focus-visible:outline-primary" aria-label={`Afficher ${getLabel(item)}`} aria-current={index === active ? "true" : undefined} onClick={() => select(index)}>
              <span aria-hidden="true" className={`size-2 rounded-full ${index === active ? "bg-primary" : "bg-muted border border-border"}`} />
            </button>
          ))}
        </div>
      )}

      {detail && (
        <section id={detailId} ref={detailRef} tabIndex={-1} aria-label={`Détails : ${getLabel(detail)}`} className="mt-6 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          <div className="mb-3 flex justify-end"><button type="button" className={controlClass} onClick={close}>Fermer les détails</button></div>
          {renderDetail(detail)}
        </section>
      )}
    </div>
  );
}
