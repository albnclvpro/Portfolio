"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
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

function Tile({ angle, offset, radius, orbit, active, label, children, buttonRef, onSelect, expanded, detailId }: {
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
}) {
  const radians = (rotation: number) => (offset - rotation) * Math.PI / 180;
  const x = useTransform(angle, (rotation) => Math.sin(radians(rotation)) * radius);
  const y = useTransform(angle, (rotation) => Math.cos(radians(rotation)) * 40);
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
            aria-label={active ? `Ouvrir ${label}` : `Afficher ${label}`}
            aria-expanded={active ? expanded : undefined}
            aria-controls={active && expanded ? detailId : undefined}
            onClick={(event) => onSelect(event.timeStamp)}
            className="absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
          >
            <span className="sr-only">{active ? "Voir les détails" : "Passer devant"}</span>
          </button>
          <p aria-hidden="true" className="px-2 py-3 text-center text-xs text-primary-ink">{active ? "Voir les détails" : "Passer devant"}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Orbit<T>({ items, label, getKey, getLabel, renderTile, renderDetail }: OrbitProps<T>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const focusNext = useRef(false);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const lastSwipe = useRef(-Infinity);
  const detailId = useId();
  const inView = useInView(rootRef, { amount: 0.2 });
  const reducedMotion = useReducedMotion();
  // The server snapshot keeps hydration static; the subscription also handles live changes.
  const mediaReduced = useSyncExternalStore(subscribeMotion, readMotion, serverMotion);
  const orbit = reducedMotion === false && !mediaReduced;
  const [cursor, setCursor] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [radius, setRadius] = useState(150);
  const [detailKey, setDetailKey] = useState<string | null>(null);
  const active = wrap(cursor, items.length);
  const detail = items.find((item) => getKey(item) === detailKey);
  const angle = useMotionValue(0);

  useEffect(() => {
    const target = stageRef.current;
    if (!target) return;
    const observer = new ResizeObserver(([entry]) => setRadius(Math.min(340, entry.contentRect.width * 0.48)));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (items.length < 2 || !orbit || !inView || paused || hovered || focused || detailKey !== null) return;
    const timer = window.setInterval(() => setCursor((value) => value + 1), 4000);
    return () => window.clearInterval(timer);
  }, [items.length, orbit, inView, paused, hovered, focused, detailKey]);

  useEffect(() => {
    const playback = animate(angle, items.length ? cursor * 360 / items.length : 0, { duration: orbit ? 0.8 : 0, ease: "easeInOut" });
    return () => playback.stop();
  }, [angle, cursor, items.length, orbit]);

  useEffect(() => {
    if (!orbit) {
      const tile = buttons.current[active]?.closest<HTMLElement>("[data-orbit-tile]");
      const stage = stageRef.current;
      if (tile && stage) stage.scrollTo({ left: Math.max(0, tile.offsetLeft - (stage.clientWidth - tile.offsetWidth) / 2), behavior: "instant" });
    }
    if (focusNext.current) {
      buttons.current[active]?.focus({ preventScroll: true });
      focusNext.current = false;
    }
  }, [active, orbit]);

  useEffect(() => {
    if (detailKey !== null) detailRef.current?.focus({ preventScroll: true });
  }, [detailKey]);

  const go = (delta: number, focus = false) => {
    focusNext.current = focus;
    setDetailKey(null);
    setCursor((value) => value + delta);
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
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocusCapture={() => setFocused(true)}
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
          pointer.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerCancel={() => { pointer.current = null; }}
        onPointerUp={(event) => {
          const start = pointer.current;
          pointer.current = null;
          if (!start) return;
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
            buttonRef={(node) => { buttons.current[index] = node; }}
            onSelect={(timeStamp) => {
              if (timeStamp - lastSwipe.current < 400) return;
              if (index === active) setDetailKey(getKey(item));
              else {
                let delta = wrap(index - active, items.length);
                if (delta > items.length / 2) delta -= items.length;
                go(delta, true);
              }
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
        <button type="button" className={controlClass} aria-label={`${paused ? "Reprendre" : "Mettre en pause"} : ${label}`} aria-pressed={paused} onClick={() => setPaused((value) => !value)}>{paused ? "Reprendre" : "Pause"}</button>
      </div>
      {items.length <= 8 && (
        <div className="flex flex-wrap justify-center" aria-label="Choisir une tuile">
          {items.map((item, index) => (
            <button key={getKey(item)} type="button" className="flex size-11 items-center justify-center rounded focus-visible:outline-2 focus-visible:outline-primary" aria-label={`Afficher ${getLabel(item)}`} aria-current={index === active ? "true" : undefined} onClick={() => go(index - active)}>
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
