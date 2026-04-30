// AGSail — shared chrome (Navbar, Footer), state hooks, and small UI atoms.
// Components attached to window for cross-script access.

const { useState, useEffect, useRef, useMemo, useCallback, createContext, useContext } = React;

// ───────────────────────────── Cart + Wishlist store (localStorage-persisted) ─────────────────────────────

const StoreCtx = createContext(null);

function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("agsail-cart") || "[]"); } catch { return []; }
  });
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem("agsail-wish") || "[]"); } catch { return []; }
  });

  useEffect(() => { localStorage.setItem("agsail-cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("agsail-wish", JSON.stringify(wishlist)); }, [wishlist]);

  const addToCart = useCallback((product, opts = {}) => {
    const { qty = 1, size = null, colour = null } = opts;
    const key = `${product.id}|${size || ""}|${colour || ""}`;
    setCart(prev => {
      const existing = prev.find(l => l.key === key);
      if (existing) {
        return prev.map(l => l.key === key ? { ...l, qty: l.qty + qty } : l);
      }
      return [...prev, {
        key, productId: product.id, name: product.name, slug: product.slug,
        price: product.price, image: product.images[0], size, colour, qty,
      }];
    });
  }, []);

  const updateQty = useCallback((key, qty) => {
    setCart(prev => prev.map(l => l.key === key ? { ...l, qty: Math.max(1, qty) } : l));
  }, []);
  const removeLine = useCallback((key) => setCart(prev => prev.filter(l => l.key !== key)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleWish = useCallback((id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }, []);

  const cartCount = cart.reduce((n, l) => n + l.qty, 0);
  const cartSubtotal = cart.reduce((n, l) => n + l.qty * l.price, 0);

  const value = { cart, wishlist, addToCart, updateQty, removeLine, clearCart, toggleWish, cartCount, cartSubtotal };
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}
const useStore = () => useContext(StoreCtx);

// ───────────────────────────── Router (hash-based) ─────────────────────────────

const RouteCtx = createContext(null);
function RouteProvider({ children }) {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#/, "") || "/");
  useEffect(() => {
    const onHash = () => setRoute(window.location.hash.replace(/^#/, "") || "/");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const navigate = useCallback((to) => {
    window.location.hash = to;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);
  return <RouteCtx.Provider value={{ route, navigate }}>{children}</RouteCtx.Provider>;
}
const useRoute = () => useContext(RouteCtx);

function Link({ to, children, className = "", ...rest }) {
  const { navigate } = useRoute();
  return (
    <a href={`#${to}`} className={className} onClick={(e) => { e.preventDefault(); navigate(to); }} {...rest}>
      {children}
    </a>
  );
}

// ───────────────────────────── UI atoms ─────────────────────────────

function Stars({ rating, size = 12, className = "" }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span className={`inline-flex items-center gap-[2px] ${className}`} aria-label={`${rating} of 5 stars`}>
      {[0, 1, 2, 3, 4].map(i => {
        const filled = i < full || (i === full && half);
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77 5.82 21l1.18-6.88-5-4.87 6.91-1.01L12 2z"/>
          </svg>
        );
      })}
    </span>
  );
}

function GrainOverlay({ opacity = 0.08 }) {
  // SVG grain overlay
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] mix-blend-multiply"
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.10 0 0 0 0 0.06 0 0 0 0 0.04 0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
      }}
    />
  );
}

// Heroicon-style minimal SVGs (no external deps)
const Icon = {
  Search: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>,
  Bag: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 7h12l-1 13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  Heart: ({ filled, ...p }) => <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/></svg>,
  User: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>,
  Menu: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M3 6h18M3 12h18M3 18h18"/></svg>,
  X: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M6 6l12 12M18 6 6 18"/></svg>,
  ArrowRight: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  ArrowLeft: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 19l-7-7 7-7"/></svg>,
  Plus: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  Minus: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M5 12h14"/></svg>,
  Play: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 5v14l12-7Z"/></svg>,
  Check: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  Chevron: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m6 9 6 6 6-6"/></svg>,
  Truck: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 7h11v10H3zM14 10h4l3 4v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>,
  Leaf: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19.5 2c0 4 .5 16.5-8.5 18Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/></svg>,
  Award: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="9" r="6"/><path d="m9 14-2 7 5-3 5 3-2-7"/></svg>,
  Compass: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6 6-2Z"/></svg>,
  Trash: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6l1 14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-14"/></svg>,
  Star: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77 5.82 21l1.18-6.88-5-4.87 6.91-1.01L12 2z"/></svg>,
  Lock: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
};

// ───────────────────────────── Navbar ─────────────────────────────

function Navbar({ onOpenSearch }) {
  const { cartCount, wishlist } = useStore();
  const { route } = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = route === "/" || route === "";
  const overHero = isHome && !scrolled;

  return (
    <>
      {/* Announcement strip */}
      <div className="bg-[var(--ag-ink)] text-[var(--ag-cream)] text-[11px] tracking-[0.18em] uppercase">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-2.5 flex items-center justify-between font-sans">
          <span className="hidden sm:inline opacity-80">Free shipping in SG over S$120 · 30-day returns · Lifetime repairs</span>
          <span className="sm:hidden opacity-80">Free SG shipping over S$120</span>
          <span className="opacity-60">SGD ▾ · EN</span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 transition-colors duration-300 ${
          overHero ? "bg-transparent text-[var(--ag-cream)]" : "bg-[var(--ag-cream)] text-[var(--ag-ink)] border-b border-[var(--ag-ink)]/10"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between gap-6">
          {/* Left nav */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] tracking-[0.04em] font-sans font-medium">
            <Link to="/products" className="hover:text-[var(--ag-amber)] transition-colors">Shop</Link>
            <Link to="/products" className="hover:text-[var(--ag-amber)] transition-colors">Journal</Link>
            <Link to="/products" className="hover:text-[var(--ag-amber)] transition-colors">Repair</Link>
            <Link to="/products" className="hover:text-[var(--ag-amber)] transition-colors">About</Link>
          </nav>

          {/* Mobile burger */}
          <button onClick={() => setMobileOpen(true)} className="lg:hidden -ml-1 p-2" aria-label="Open menu">
            <Icon.Menu className="w-6 h-6"/>
          </button>

          {/* Wordmark */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2 select-none">
            <span className="block font-display text-[26px] leading-none tracking-[-0.01em]">AGSail</span>
            <span className="block text-[9px] tracking-[0.32em] uppercase font-sans text-center mt-1 opacity-70">EST · 2019 · SG</span>
          </Link>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 ml-auto">
            <button onClick={onOpenSearch} aria-label="Search" className="p-2 hover:text-[var(--ag-amber)] transition-colors">
              <Icon.Search className="w-5 h-5"/>
            </button>
            <Link to="/products" aria-label="Wishlist" className="relative p-2 hover:text-[var(--ag-amber)] transition-colors">
              <Icon.Heart className="w-5 h-5"/>
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[var(--ag-amber)] text-[var(--ag-cream)] text-[9px] font-sans font-semibold rounded-full w-4 h-4 flex items-center justify-center">{wishlist.length}</span>
              )}
            </Link>
            <Link to="/products" aria-label="Account" className="hidden sm:inline-flex p-2 hover:text-[var(--ag-amber)] transition-colors">
              <Icon.User className="w-5 h-5"/>
            </Link>
            <Link to="/cart" aria-label="Cart" className="relative p-2 hover:text-[var(--ag-amber)] transition-colors">
              <Icon.Bag className="w-5 h-5"/>
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[var(--ag-amber)] text-[var(--ag-cream)] text-[9px] font-sans font-semibold rounded-full w-4 h-4 flex items-center justify-center">{cartCount}</span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-[var(--ag-cream)] text-[var(--ag-ink)] flex flex-col p-6">
          <div className="flex items-center justify-between">
            <span className="font-display text-[26px]">AGSail</span>
            <button onClick={() => setMobileOpen(false)} aria-label="Close"><Icon.X className="w-6 h-6"/></button>
          </div>
          <nav className="mt-12 flex flex-col gap-6 font-display text-[40px] leading-[1.05]">
            {[["/products","Shop"],["/products","Journal"],["/products","Repair"],["/products","About"]].map(([to,label]) => (
              <Link key={label} to={to} onClick={() => setMobileOpen(false)}>{label}</Link>
            ))}
          </nav>
          <div className="mt-auto text-xs tracking-[0.18em] uppercase font-sans opacity-60">Singapore · Globally shipped</div>
        </div>
      )}
    </>
  );
}

// ───────────────────────────── Footer ─────────────────────────────

function Footer() {
  return (
    <footer className="bg-[var(--ag-forest)] text-[var(--ag-cream)] mt-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10">
          <div className="col-span-2 md:col-span-4">
            <div className="font-display text-[42px] leading-[0.95] tracking-[-0.01em]">AGSail</div>
            <p className="mt-5 text-sm leading-relaxed opacity-80 max-w-xs font-sans">
              Built in Singapore for the equator and everywhere it points. Outdoor and home goods made to outlast the season they shipped in.
            </p>
            <div className="flex gap-3 mt-6">
              {["IG","FB","YT","RSS"].map(s => (
                <a key={s} href="#" className="w-9 h-9 rounded-full border border-[var(--ag-cream)]/30 inline-flex items-center justify-center text-[10px] font-sans tracking-wider hover:bg-[var(--ag-cream)] hover:text-[var(--ag-forest)] transition-colors">{s}</a>
              ))}
            </div>
          </div>
          <div className="md:col-span-2 md:col-start-6">
            <FootCol title="Shop" items={["All Products","Tents & Shelter","Hiking & Trekking","Apparel","Lighting & Power","Cookware","Home & Hardware"]}/>
          </div>
          <div className="md:col-span-2">
            <FootCol title="Service" items={["Shipping","Returns","Repairs","Size Guide","Care","Contact"]}/>
          </div>
          <div className="md:col-span-2">
            <FootCol title="Company" items={["Our Story","Materials","Sustainability","Field Notes","Stockists","Careers"]}/>
          </div>
          <div className="md:col-span-2">
            <FootCol title="Legal" items={["Terms","Privacy","Cookies","Accessibility"]}/>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-[var(--ag-cream)]/15 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-[11px] tracking-[0.16em] uppercase font-sans opacity-70">
          <span>© 2026 AGSail Pte. Ltd.  ·  72 Tras St, Singapore 079011</span>
          <span className="flex items-center gap-3">
            <span>Carbon-neutral shipping</span>
            <span className="opacity-50">·</span>
            <span>1% for the wild</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

function FootCol({ title, items }) {
  return (
    <div>
      <div className="text-[10px] tracking-[0.24em] uppercase font-sans opacity-60 mb-4">{title}</div>
      <ul className="space-y-2.5 font-sans text-[13px]">
        {items.map(i => <li key={i}><a href="#" className="opacity-90 hover:opacity-100 hover:text-[var(--ag-amber)] transition-colors">{i}</a></li>)}
      </ul>
    </div>
  );
}

// ───────────────────────────── Search overlay ─────────────────────────────

function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState("");
  const inputRef = useRef(null);
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 50); }, [open]);
  if (!open) return null;
  const { PRODUCTS } = window.AGSAIL_DATA;
  const results = q ? PRODUCTS.filter(p => p.name.toLowerCase().includes(q.toLowerCase())).slice(0, 6) : PRODUCTS.slice(0, 4);
  return (
    <div className="fixed inset-0 z-[60] bg-[var(--ag-ink)]/80 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-[var(--ag-cream)] text-[var(--ag-ink)] max-w-[900px] mx-auto mt-24 p-8 md:p-12 rounded-sm" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-4 border-b border-[var(--ag-ink)]/30 pb-4">
          <Icon.Search className="w-6 h-6 opacity-60"/>
          <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} placeholder="Search tents, jackets, lanterns…" className="flex-1 bg-transparent outline-none font-display text-[28px] placeholder:opacity-40"/>
          <button onClick={onClose}><Icon.X className="w-6 h-6"/></button>
        </div>
        <div className="mt-6">
          <div className="text-[10px] tracking-[0.24em] uppercase font-sans opacity-60 mb-4">{q ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Popular right now"}</div>
          <ul className="divide-y divide-[var(--ag-ink)]/10">
            {results.map(p => (
              <li key={p.id}>
                <Link to={`/products/${p.slug}`} onClick={onClose} className="flex items-center gap-4 py-3 hover:bg-[var(--ag-ink)]/5 -mx-2 px-2">
                  <img src={p.images[0]} alt="" className="w-14 h-14 object-cover" loading="lazy"/>
                  <span className="flex-1">
                    <div className="font-display text-[18px]">{p.name}</div>
                    <div className="text-[11px] uppercase tracking-[0.16em] font-sans opacity-60">{p.categoryName}</div>
                  </span>
                  <span className="font-sans text-sm tabular-nums">S${p.price}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────── Notifications (cart added) ─────────────────────────────

const ToastCtx = createContext(null);
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const push = useCallback((msg) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, msg }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 2400);
  }, []);
  return (
    <ToastCtx.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[70] flex flex-col gap-2 pointer-events-none">
        {toasts.map(t => (
          <div key={t.id} className="bg-[var(--ag-ink)] text-[var(--ag-cream)] px-5 py-3 rounded-sm shadow-lg font-sans text-sm flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
            <Icon.Check className="w-4 h-4 text-[var(--ag-amber)]"/>{t.msg}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
const useToast = () => useContext(ToastCtx);

// ───────────────────────────── Reveal-on-scroll util ─────────────────────────────

function Reveal({ children, delay = 0, y = 24, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}
      style={{
        transform: shown ? "translateY(0)" : `translateY(${y}px)`,
        opacity: shown ? 1 : 0,
        transition: `transform 900ms cubic-bezier(.2,.7,.2,1) ${delay}ms, opacity 900ms ${delay}ms`,
      }}>
      {children}
    </div>
  );
}

// Format SGD
const fmt = (n) => `S$${n.toFixed(2).replace(/\.00$/, "")}`;

Object.assign(window, {
  StoreProvider, useStore,
  RouteProvider, useRoute, Link,
  ToastProvider, useToast,
  Stars, GrainOverlay, Icon, Reveal, fmt,
  Navbar, Footer, SearchOverlay,
});
