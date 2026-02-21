"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { categories } from "@/data/menu";
import type { MenuItem } from "@/data/menu";

export default function Menu() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchRef = useRef({ startX: 0, startY: 0, locked: false });
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [tabCenters, setTabCenters] = useState<number[]>([]);

  useEffect(() => {
    function measure() {
      const centers: number[] = [];
      tabRefs.current.forEach((tab) => {
        if (tab) {
          centers.push(tab.offsetLeft + tab.offsetWidth / 2);
        }
      });
      if (centers.length) setTabCenters(centers);
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(categories.length - 1, index));
      if (clamped !== active) setActive(clamped);
      setDragOffset(0);
    },
    [active]
  );

  function handleTouchStart(e: React.TouchEvent) {
    touchRef.current = {
      startX: e.touches[0].clientX,
      startY: e.touches[0].clientY,
      locked: false,
    };
    setIsDragging(true);
  }

  function handleTouchMove(e: React.TouchEvent) {
    const dx = e.touches[0].clientX - touchRef.current.startX;
    const dy = e.touches[0].clientY - touchRef.current.startY;

    if (!touchRef.current.locked) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
        setIsDragging(false);
        return;
      }
      if (Math.abs(dx) > 8) {
        touchRef.current.locked = true;
      }
      return;
    }

    e.preventDefault();

    const containerWidth = containerRef.current?.offsetWidth || 400;
    const resistance =
      (active === 0 && dx > 0) ||
      (active === categories.length - 1 && dx < 0)
        ? 0.25
        : 1;
    setDragOffset((dx / containerWidth) * resistance);
  }

  function handleTouchEnd() {
    if (!isDragging) {
      setDragOffset(0);
      return;
    }
    setIsDragging(false);

    const threshold = 0.15;
    if (dragOffset < -threshold) {
      goTo(active + 1);
    } else if (dragOffset > threshold) {
      goTo(active - 1);
    } else {
      setDragOffset(0);
    }
  }

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(active + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(active - 1);
      }
    }

    el.addEventListener("keydown", handleKeyDown);
    return () => el.removeEventListener("keydown", handleKeyDown);
  }, [active, goTo]);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  const selectedIndex = selected
    ? categories[active].items.findIndex((i) => i.name === selected.name)
    : -1;
  const allItems = categories.flatMap((c) => c.items);
  const globalIndex = selected ? allItems.findIndex((i) => i.name === selected.name) : -1;

  function navigateDish(direction: 1 | -1) {
    const next = globalIndex + direction;
    if (next >= 0 && next < allItems.length) {
      setSelected(allItems[next]);
      const catIndex = categories.findIndex((c) =>
        c.items.some((i) => i.name === allItems[next].name)
      );
      if (catIndex !== -1 && catIndex !== active) setActive(catIndex);
    }
  }

  const contentOffset = -active + dragOffset;

  const avgStep =
    tabCenters.length > 1
      ? (tabCenters[tabCenters.length - 1] - tabCenters[0]) /
        (tabCenters.length - 1)
      : 140;
  const activeCenter = tabCenters[active] ?? 0;
  const tabTx = -activeCenter + dragOffset * avgStep;

  return (
    <>
      <section
        ref={sectionRef}
        id="menu"
        aria-label="Restaurant menu"
        className="py-24 md:py-32 bg-dark-lighter overflow-hidden"
        tabIndex={-1}
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">
              The Menu
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-4">
              Crafted With Passion
            </h2>
          </div>
        </div>

        <div
          ref={containerRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="touch-pan-y"
        >
          <div className="relative mb-8">
            <div
              className="overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 5%, rgba(0,0,0,0.08) 18%, rgba(0,0,0,0.4) 30%, black 42%, black 58%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.08) 82%, transparent 95%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 5%, rgba(0,0,0,0.08) 18%, rgba(0,0,0,0.4) 30%, black 42%, black 58%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.08) 82%, transparent 95%)",
              }}
            >
              <div
                className={
                  isDragging
                    ? ""
                    : "transition-transform duration-400 ease-out"
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "2.5rem",
                  transform: `translateX(calc(50% + ${tabTx}px))`,
                }}
              >
                {categories.map((cat, i) => (
                  <button
                    key={cat.name}
                    ref={(el) => { tabRefs.current[i] = el; }}
                    onClick={() => goTo(i)}
                    className={`uppercase tracking-[0.25em] whitespace-nowrap cursor-pointer shrink-0 transition-all duration-300 ${
                      i === active
                        ? "text-gold font-bold text-base md:text-lg"
                        : "text-cream/30 font-normal text-sm"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-px bg-warm-gray/20 mt-4 mx-6" />
          </div>

          <div className="max-w-5xl mx-auto px-6">
            <div
              className="relative h-16 md:h-12 mb-6 overflow-hidden"
              aria-live="polite"
              aria-atomic="true"
            >
              {categories.map((cat, i) => {
                const d = i - active - dragOffset;
                return (
                  <p
                    key={cat.name}
                    className={`absolute inset-0 text-center text-cream/60 text-sm md:text-base max-w-xl mx-auto leading-relaxed ${
                      isDragging
                        ? ""
                        : "transition-all duration-400 ease-out"
                    }`}
                    style={{
                      transform: `translateX(${d * 110}%)`,
                      opacity: Math.max(0, 1 - Math.abs(d) * 1.5),
                    }}
                  >
                    {cat.description}
                  </p>
                );
              })}
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-6">
            <div className="relative overflow-hidden">
              <div
                className={`flex ${
                  isDragging
                    ? ""
                    : "transition-transform duration-400 ease-out"
                }`}
                style={{ transform: `translateX(${contentOffset * 100}%)` }}
              >
                {categories.map((cat) => (
                  <div key={cat.name} className="w-full shrink-0 space-y-1">
                    {cat.items.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => setSelected(item)}
                        className="group flex items-center gap-5 py-5 border-b border-warm-gray/50 hover:border-gold/30 transition-colors duration-300 w-full text-left cursor-pointer"
                      >
                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-sm overflow-hidden shrink-0 relative">
                          {item.image ? (
                            <>
                              <div className="absolute inset-0 bg-warm-gray/30 shimmer" />
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="80px"
                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                              />
                            </>
                          ) : (
                            <div className="w-full h-full bg-warm-gray/30 flex items-center justify-center">
                              <svg
                                className="w-6 h-6 text-gold/15"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={1}
                                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                              </svg>
                            </div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0 pr-4">
                          <div className="flex items-center gap-3">
                            <h3 className="font-serif text-xl text-cream group-hover:text-gold transition-colors duration-300">
                              {item.name}
                            </h3>
                            <svg
                              className="w-4 h-4 text-cream/20 group-hover:text-gold/60 transition-all duration-300 group-hover:translate-x-1"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </div>
                          <p className="text-cream/50 text-sm mt-1.5 leading-relaxed line-clamp-2">
                            {item.desc}
                          </p>
                        </div>
                        <p className="font-serif text-xl text-gold whitespace-nowrap shrink-0">
                          {item.price}
                        </p>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-8" role="tablist" aria-label="Menu categories">
              {categories.map((cat, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => goTo(i)}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    i === active
                      ? "w-6 h-1.5 bg-gold"
                      : "w-1.5 h-1.5 bg-warm-gray hover:bg-cream/30"
                  }`}
                  aria-label={cat.name}
                />
              ))}
            </div>

            <p className="text-center text-cream/30 text-xs mt-4 hidden md:block">
              Use arrow keys or swipe to browse categories
            </p>
          </div>
        </div>
      </section>

      {selected && (
        <DishModal
          item={selected}
          onClose={() => setSelected(null)}
          onPrev={globalIndex > 0 ? () => navigateDish(-1) : undefined}
          onNext={
            globalIndex < allItems.length - 1
              ? () => navigateDish(1)
              : undefined
          }
          position={`${globalIndex + 1} / ${allItems.length}`}
        />
      )}
    </>
  );
}

function DishModal({
  item,
  onClose,
  onPrev,
  onNext,
  position,
}: {
  item: MenuItem;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  position: string;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowLeft" && onPrev) {
        e.preventDefault();
        onPrev();
        return;
      }
      if (e.key === "ArrowRight" && onNext) {
        e.preventDefault();
        onNext();
        return;
      }
      if (e.key !== "Tab") return;

      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <div
        ref={modalRef}
        className="relative bg-dark border border-warm-gray/50 rounded-sm max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
          <span className="text-cream/30 text-xs tracking-wider mr-1">
            {position}
          </span>
          <button
            ref={closeRef}
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-cream/40 hover:text-cream focus-visible:text-cream focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/50 rounded-sm transition-colors cursor-pointer"
            aria-label={`Close ${item.name} details`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="aspect-[16/9] bg-warm-gray/30 relative overflow-hidden">
          {(onPrev || onNext) && (
            <div className="absolute inset-0 z-10 flex items-center justify-between px-3 pointer-events-none">
              {onPrev ? (
                <button
                  onClick={onPrev}
                  className="pointer-events-auto w-9 h-9 rounded-full bg-black/30 flex items-center justify-center text-cream/40 hover:text-cream hover:bg-black/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/50 transition-all cursor-pointer"
                  aria-label="Previous dish"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              ) : (
                <span />
              )}
              {onNext ? (
                <button
                  onClick={onNext}
                  className="pointer-events-auto w-9 h-9 rounded-full bg-black/30 flex items-center justify-center text-cream/40 hover:text-cream hover:bg-black/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/50 transition-all cursor-pointer"
                  aria-label="Next dish"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ) : (
                <span />
              )}
            </div>
          )}
          {item.image ? (
            <>
              <div className="absolute inset-0 shimmer" />
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                priority
              />
            </>
          ) : (
            <div className="flex items-center justify-center w-full h-full">
              <div className="text-center">
                <svg className="w-12 h-12 mx-auto mb-3 text-gold/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-cream/20 text-xs uppercase tracking-widest">
                  {item.name}
                </p>
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
        </div>

        <div className="p-8 md:p-10 -mt-12 relative">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-cream">
                {item.name}
              </h2>
              <p className="text-cream/50 mt-2">{item.desc}</p>
            </div>
            <p className="font-serif text-2xl text-gold ml-6 shrink-0">
              {item.price}
            </p>
          </div>

          <div className="h-px bg-warm-gray/30 mb-8" />

          <div className="mb-10">
            <h3 className="text-gold uppercase tracking-[0.2em] text-xs mb-4">
              How It&apos;s Made
            </h3>
            <p className="text-cream/70 leading-relaxed">{item.preparation}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-gold uppercase tracking-[0.2em] text-xs mb-4">
                Ingredients
              </h3>
              <ul className="space-y-2">
                {item.ingredients.map((ing) => (
                  <li key={ing} className="text-cream/60 text-sm flex items-start gap-3">
                    <span className="w-1 h-1 rounded-full bg-gold/50 mt-2 shrink-0" />
                    {ing}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-gold uppercase tracking-[0.2em] text-xs mb-4">
                Pairs Well With
              </h3>
              <div className="bg-warm-gray/20 border border-warm-gray/30 rounded-sm p-5">
                <div className="flex items-center gap-3 mb-3">
                  <svg className="w-5 h-5 text-gold/60 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <p className="font-serif text-lg text-cream">
                    {item.pairing}
                  </p>
                </div>
                <p className="text-cream/50 text-sm leading-relaxed">
                  {item.pairingNote}
                </p>
              </div>
            </div>
          </div>

          <p className="text-cream/25 text-xs text-center mt-8 hidden md:block">
            Use arrow keys to browse dishes
          </p>
        </div>
      </div>
    </div>
  );
}
