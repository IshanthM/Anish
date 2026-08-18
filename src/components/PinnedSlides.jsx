import { useRef, useState, useCallback } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useCalmMotion } from '../motion/useCalmMotion';

/**
 * The reference site's signature move: a section that pins to the top of the
 * viewport while numbered slides advance with the scroll.
 *
 * Two things make this safe to ship on a site for disabled people:
 *
 *  1. Calm mode renders a completely different, static layout — a plain
 *     numbered list of the same content. Not "the animation switched off":
 *     a second designed layout with no sticky positioning at all.
 *  2. Even in motion mode, the numbered indicators are real buttons that jump
 *     to a slide. Scroll-linked content that can only be reached by scrolling
 *     is a keyboard trap; this gives it a proper non-scroll control surface.
 *
 * Inactive slides get `inert`, so focus never lands on invisible content.
 */
export function PinnedSlides({ slides, label, eyebrow, title }) {
  const { calm } = useCalmMotion();

  if (calm) {
    return <StaticSlides slides={slides} label={label} eyebrow={eyebrow} title={title} />;
  }
  return <ScrollPinnedSlides slides={slides} label={label} eyebrow={eyebrow} title={title} />;
}

/* ------------------------------------------------------------------ */
/* Motion version                                                      */
/* ------------------------------------------------------------------ */

function ScrollPinnedSlides({ slides, label, eyebrow, title }) {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const n = slides.length;

  /* layoutEffect:false is load-bearing. Under React StrictMode the double
     mount leaves useScroll measuring a detached element, which pins progress
     at a constant (~0.99) and freezes the whole sequence. Measuring in a
     passive effect instead binds to the element that actually committed. */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
    layoutEffect: false,
  });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const next = Math.min(n - 1, Math.max(0, Math.floor(p * n - 1e-6)));
    setActive((prev) => (prev === next ? prev : next));
  });

  // Jump to a slide without needing to scroll by hand.
  const goToSlide = useCallback(
    (i) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const range = el.offsetHeight - window.innerHeight;
      const target = top + ((i + 0.5) / n) * range;
      window.scrollTo({ top: target, behavior: 'smooth' });
    },
    [n]
  );

  return (
    <section
      ref={sectionRef}
      className="pin"
      aria-label={label}
      style={{ height: `calc(100vh + ${(n - 1) * 78}vh)` }}
    >
      <div className="pin-sticky">
        <div className="shell pin-inner">
          <header className="pin-head">
            <p className="mono pin-eyebrow">{eyebrow}</p>
            <h2 className="display display-md">{title}</h2>
          </header>

          <div className="pin-body">
            <ol className="pin-nav" aria-label={`${label} — jump to`}>
              {slides.map((s, i) => (
                <li key={s.title}>
                  <button
                    type="button"
                    className="pin-nav-btn mono"
                    aria-current={i === active ? 'true' : undefined}
                    onClick={() => goToSlide(i)}
                  >
                    <span className="pin-nav-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="pin-nav-label">{s.title}</span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="pin-stage">
              {slides.map((slide, i) => (
                <PinnedSlide
                  key={slide.title}
                  slide={slide}
                  index={i}
                  isActive={i === active}
                />
              ))}
            </div>
          </div>

          <div className="pin-progress" aria-hidden="true">
            <motion.span className="pin-progress-bar" style={{ scaleX: scrollYProgress }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function PinnedSlide({ slide, index, isActive }) {
  /* Crossfade is driven by the discrete active index rather than by four
     independent scroll-linked ranges. Range-mapping each slide separately
     let them desync at the ends of the sequence — the first slide could sit
     at full opacity underneath the last one. Keying off one index makes
     "exactly one slide is visible" true by construction. */
  return (
    <motion.article
      className="pin-slide"
      initial={false}
      animate={{
        opacity: isActive ? 1 : 0,
        y: isActive ? 0 : 24,
      }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{ pointerEvents: isActive ? 'auto' : 'none' }}
      inert={!isActive || undefined}
      aria-hidden={!isActive}
    >
      <p className="pin-slide-num mono">{String(index + 1).padStart(2, '0')}</p>
      <h3 className="display display-sm pin-slide-title">{slide.title}</h3>
      <p className="pin-slide-lede">{slide.lede}</p>
      <ul className="pin-list">
        {slide.points.map((p) => (
          <li key={p}>
            <span className="pin-tick" aria-hidden="true" />
            {p}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/* Calm version — a genuine alternative layout, not a disabled animation */
/* ------------------------------------------------------------------ */

function StaticSlides({ slides, label, eyebrow, title }) {
  return (
    <section className="section section-hairline" aria-label={label}>
      <div className="shell">
        <header className="section-head">
          <p className="mono eyebrow">{eyebrow}</p>
          <h2 className="display display-md">{title}</h2>
        </header>

        <ol className="static-slides">
          {slides.map((slide, i) => (
            <li className="static-slide" key={slide.title}>
              <p className="pin-slide-num mono">{String(i + 1).padStart(2, '0')}</p>
              <div>
                <h3 className="display display-sm pin-slide-title">{slide.title}</h3>
                <p className="pin-slide-lede">{slide.lede}</p>
                <ul className="pin-list">
                  {slide.points.map((p) => (
                    <li key={p}>
                      <span className="pin-tick" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
