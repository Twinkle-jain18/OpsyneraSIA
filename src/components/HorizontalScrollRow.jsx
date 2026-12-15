import { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Compact horizontal scroll row with snap alignment, edge fade cues,
 * proportional gold progress bar, and prev/next controls for mobile and desktop.
 */
export default function HorizontalScrollRow({
  children,
  variant = 'light',
  ariaLabel = 'Horizontal card row',
  className = '',
}) {
  const trackRef = useRef(null);
  const [scrollState, setScrollState] = useState({
    hasOverflow: false,
    canLeft: false,
    canRight: false,
    thumbLeftPct: 0,
    thumbWidthPct: 100,
  });

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = scrollWidth - clientWidth;
    const hasOverflow = maxScroll > 4;

    if (!hasOverflow) {
      setScrollState({
        hasOverflow: false,
        canLeft: false,
        canRight: false,
        thumbLeftPct: 0,
        thumbWidthPct: 100,
      });
      return;
    }

    const thumbWidthPct = Math.max(20, Math.min(85, (clientWidth / scrollWidth) * 100));
    const ratio = Math.max(0, Math.min(1, scrollLeft / maxScroll));
    const thumbLeftPct = ratio * (100 - thumbWidthPct);

    setScrollState({
      hasOverflow: true,
      canLeft: scrollLeft > 4,
      canRight: scrollLeft < maxScroll - 4,
      thumbLeftPct,
      thumbWidthPct,
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateScrollState();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateScrollState) : null;
    ro?.observe(el);
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      ro?.disconnect();
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByStep = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(240, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const isDark = variant === 'dark';
  const fadeBg = isDark ? 'from-[#071A3D]' : 'from-white';
  const trackBg = isDark ? 'bg-white/15' : 'bg-slate-200';
  const btnBase = isDark
    ? 'border-white/15 bg-white/8 text-white hover:border-[#C49A6C] hover:text-[#C49A6C]'
    : 'border-slate-200 bg-white text-[#071A3D] hover:border-[#C49A6C] hover:text-[#C49A6C] shadow-xs';

  return (
    <div className={`relative ${className}`}>
      <div className="flex items-center gap-1.5 sm:gap-3">
        {scrollState.hasOverflow && (
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            disabled={!scrollState.canLeft}
            aria-label="Scroll left"
            className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center flex-shrink-0 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-default ${btnBase}`}
          >
            <ChevronLeft size={15} />
          </button>
        )}

        <div className="relative flex-1 min-w-0">
          <div
            ref={trackRef}
            role="region"
            aria-label={ariaLabel}
            className="no-scrollbar flex flex-nowrap items-stretch gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth overscroll-x-contain py-1"
          >
            {children}
          </div>

          {/* Subtle edge fade indicators */}
          {scrollState.canLeft && (
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 w-5 sm:w-7 bg-gradient-to-r ${fadeBg} to-transparent`}
            />
          )}
          {scrollState.canRight && (
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-8 bg-gradient-to-l ${fadeBg} to-transparent`}
            />
          )}
        </div>

        {scrollState.hasOverflow && (
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            disabled={!scrollState.canRight}
            aria-label="Scroll right"
            className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center flex-shrink-0 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-default ${btnBase}`}
          >
            <ChevronRight size={15} />
          </button>
        )}
      </div>

      {/* Compact scroll progress indicator */}
      {scrollState.hasOverflow && (
        <div className={`relative mt-2 mx-9 sm:mx-12 h-[2.5px] rounded-full overflow-hidden ${trackBg}`}>
          <div
            className="absolute top-0 bottom-0 rounded-full bg-[#C49A6C] transition-[left,width] duration-150 ease-out"
            style={{
              left: `${scrollState.thumbLeftPct}%`,
              width: `${scrollState.thumbWidthPct}%`,
            }}
          />
        </div>
      )}
    </div>
  );
}
