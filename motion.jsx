// Motion primitives — scroll-reveal, count-up, split-text, marquee, parallax, magnetic
// All respect prefers-reduced-motion.

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Hook: triggers `once: true` IntersectionObserver, returns [ref, inView]
function useInView(opts = {}) {
  const ref = React.useRef(null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) { setInView(true); return; }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            obs.disconnect();
          }
        });
      },
      { threshold: opts.threshold ?? 0.15, rootMargin: opts.rootMargin ?? "0px 0px -10% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

// <Reveal> — fade + lift, optional stagger (children-driven via CSS var --i)
const Reveal = ({ children, as: Tag = "div", delay = 0, y = 32, className = "", style, ...rest }) => {
  const [ref, inView] = useInView();
  const reduce = prefersReduced();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "in" : ""} ${className}`}
      style={{
        ...style,
        transitionDelay: reduce ? "0ms" : delay + "ms",
        "--reveal-y": y + "px",
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

// <SplitText> — splits a string into spans (words by default) for staggered reveal
const SplitText = ({ text, by = "word", as: Tag = "span", className = "", stagger = 40, baseDelay = 0, y = 28 }) => {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const reduce = prefersReduced();
  const parts = by === "word" ? text.split(/(\s+)/) : text.split("");
  return (
    <Tag ref={ref} className={`split-text ${inView ? "in" : ""} ${className}`}>
      {parts.map((p, i) =>
        /^\s+$/.test(p) ? (
          <span key={i}>{p}</span>
        ) : (
          <span
            key={i}
            className="split-token"
            style={{
              transitionDelay: reduce ? "0ms" : baseDelay + i * stagger + "ms",
              "--split-y": y + "px",
            }}
          >
            <span className="split-token-inner">{p}</span>
          </span>
        )
      )}
    </Tag>
  );
};

// <CountUp> — animates from 0 to `to`. Respects reduced-motion.
const CountUp = ({ to, duration = 1600, decimals = 0, suffix = "", prefix = "" }) => {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    if (!inView) return;
    if (prefersReduced()) { setVal(to); return; }
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(to * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref}>{prefix}{val.toFixed(decimals)}{suffix}</span>;
};

// <Parallax> — translates Y based on viewport scroll position
const Parallax = ({ children, speed = 0.15, className = "", style }) => {
  const ref = React.useRef(null);
  const [offset, setOffset] = React.useState(0);
  React.useEffect(() => {
    if (prefersReduced()) return;
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const center = rect.top + rect.height / 2;
        const dist = (center - vh / 2);
        setOffset(-dist * speed);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed]);
  return (
    <div ref={ref} className={className} style={{ ...style, transform: `translate3d(0, ${offset}px, 0)`, willChange: "transform" }}>
      {children}
    </div>
  );
};

// <Marquee> — infinite scroll. duplicates children to seam.
const Marquee = ({ children, speed = 60, direction = "left", className = "" }) => {
  const reduce = prefersReduced();
  const dur = (1 / Math.max(0.1, speed)) * 1000;
  return (
    <div className={`marquee ${className}`}>
      <div
        className="marquee-track"
        style={{
          animationDuration: reduce ? "0ms" : dur + "s",
          animationDirection: direction === "right" ? "reverse" : "normal",
        }}
      >
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
};

// <Magnetic> — button/link that pulls toward cursor
const Magnetic = ({ children, strength = 0.25, className = "", as: Tag = "div", ...rest }) => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (prefersReduced()) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    };
    const onLeave = () => { el.style.transform = ""; };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);
  return <Tag ref={ref} className={`magnetic ${className}`} {...rest}>{children}</Tag>;
};

// <Tilt> — 3D card tilt on hover
const Tilt = ({ children, max = 8, className = "", style }) => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (prefersReduced()) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
    };
    const onLeave = () => { el.style.transform = ""; };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [max]);
  return <div ref={ref} className={`tilt ${className}`} style={{ ...style, transformStyle: "preserve-3d", transition: "transform 0.4s cubic-bezier(.16,1,.3,1)" }}>{children}</div>;
};

// Hook: scroll progress 0-1 within viewport for an element
function useScrollProgress() {
  const ref = React.useRef(null);
  const [p, setP] = React.useState(0);
  React.useEffect(() => {
    const onScroll = () => {
      const el = ref.current; if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh;
      const seen = Math.max(0, vh - rect.top);
      setP(Math.max(0, Math.min(1, seen / total)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return [ref, p];
}

Object.assign(window, {
  useInView, Reveal, SplitText, CountUp, Parallax, Marquee, Magnetic, Tilt, useScrollProgress, prefersReduced,
});
