// Shared chrome: Nav, Footer, icons, ProductCard, formatters
// Exposes globals: Nav, Footer, Icon, ProductCard, fmt, Stars, ScrollToTop

const fmt = (n) => "S$" + n.toLocaleString("en-SG", { minimumFractionDigits: 0, maximumFractionDigits: 0 });

// ============ ICONS ============
const Icon = ({ name, size = 18, stroke = 1.5 }) => {
  const props = {
    width: size, height: size, viewBox: "0 0 24 24",
    fill: "none", stroke: "currentColor",
    strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round"
  };
  switch (name) {
    case "search": return <svg {...props}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case "user": return <svg {...props}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>;
    case "heart": return <svg {...props}><path d="M12 21s-7-4.5-9.5-9C1 9 2.5 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3 4 0 5.5 4 4 7-2.5 4.5-9.5 9-9.5 9z"/></svg>;
    case "heart-fill": return <svg {...props} fill="currentColor"><path d="M12 21s-7-4.5-9.5-9C1 9 2.5 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3 4 0 5.5 4 4 7-2.5 4.5-9.5 9-9.5 9z"/></svg>;
    case "bag": return <svg {...props}><path d="M5 7h14l-1.5 13a2 2 0 0 1-2 1.8h-9a2 2 0 0 1-2-1.8L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>;
    case "menu": return <svg {...props}><path d="M3 6h18M3 12h18M3 18h18"/></svg>;
    case "x": return <svg {...props}><path d="M18 6 6 18M6 6l12 12"/></svg>;
    case "plus": return <svg {...props}><path d="M12 5v14M5 12h14"/></svg>;
    case "minus": return <svg {...props}><path d="M5 12h14"/></svg>;
    case "arrow-right": return <svg {...props}><path d="M5 12h14M13 5l7 7-7 7"/></svg>;
    case "arrow-left": return <svg {...props}><path d="M19 12H5M11 5l-7 7 7 7"/></svg>;
    case "arrow-up-right": return <svg {...props}><path d="M7 17 17 7M8 7h9v9"/></svg>;
    case "chevron-down": return <svg {...props}><path d="m6 9 6 6 6-6"/></svg>;
    case "chevron-right": return <svg {...props}><path d="m9 6 6 6-6 6"/></svg>;
    case "check": return <svg {...props}><path d="m5 12 4.5 4.5L20 6"/></svg>;
    case "star": return <svg {...props} fill="currentColor" stroke="none"><path d="m12 2 2.9 6.4 7.1.6-5.4 4.7 1.7 6.9L12 17l-6.3 3.6 1.7-6.9L2 9l7.1-.6z"/></svg>;
    case "star-empty": return <svg {...props}><path d="m12 2 2.9 6.4 7.1.6-5.4 4.7 1.7 6.9L12 17l-6.3 3.6 1.7-6.9L2 9l7.1-.6z"/></svg>;
    case "truck": return <svg {...props}><path d="M3 7h11v10H3zM14 11h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>;
    case "shield": return <svg {...props}><path d="M12 3 4 6v6c0 4.5 3 8.5 8 9 5-.5 8-4.5 8-9V6l-8-3z"/></svg>;
    case "leaf": return <svg {...props}><path d="M11 20A7 7 0 0 1 9.8 6.6C13.7 4 17 5 21 3c1 6.3 1 14-2 17.3a7 7 0 0 1-8 0z"/><path d="M2 21c0-3 1.85-5.65 5.5-7"/></svg>;
    case "filter": return <svg {...props}><path d="M3 6h18M6 12h12M10 18h4"/></svg>;
    case "grid": return <svg {...props}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>;
    case "list": return <svg {...props}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>;
    case "trash": return <svg {...props}><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6l1 14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-14"/></svg>;
    case "lock": return <svg {...props}><rect x="4" y="11" width="16" height="10" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>;
    case "play": return <svg {...props} fill="currentColor" stroke="none"><path d="M6 4l14 8-14 8z"/></svg>;
    default: return null;
  }
};

// ============ STARS ============
const Stars = ({ rating, size = 13 }) => {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span className="stars" style={{ alignItems: "center" }}>
      {[0,1,2,3,4].map(i => (
        <Icon
          key={i}
          name={i < full ? "star" : (i === full && half ? "star" : "star-empty")}
          size={size}
        />
      ))}
    </span>
  );
};

// ============ NAV ============
const Nav = ({ route, navigate, cartCount, wishlistCount }) => {
  const [searchOpen, setSearchOpen] = React.useState(false);
  const links = [
    { id: "products", label: "Shop" },
    { id: "products", label: "New", filter: { isNew: true } },
    { id: "home", label: "Journal" },
    { id: "home", label: "About" },
  ];
  const isActive = (id) => route.page === id;

  return (
    <header className="nav">
      <div className="nav-announce">
        <span>FREE SHIPPING OVER S$120 · LIFETIME REPAIRS</span>
        <span className="sep">|</span>
        <span className="tagline">LIVE · EXPLORE · PASSION</span>
        <span className="sep">|</span>
        <span>SHOP ON <a href="https://www.amazon.com/stores/agsail" target="_blank" style={{ color: "var(--teal)", textDecoration: "underline" }}>AMAZON</a></span>
      </div>
      <div className="container">
        <div className="nav-inner">
          <nav className="nav-links">
            <a className={isActive("products") ? "active" : ""} onClick={(e) => { e.preventDefault(); navigate({ page: "products" }); }} href="#">Shop all</a>
            <a onClick={(e) => { e.preventDefault(); navigate({ page: "products", filter: { category: "tents" } }); }} href="#">Shelter</a>
            <a onClick={(e) => { e.preventDefault(); navigate({ page: "products", filter: { category: "apparel" } }); }} href="#">Apparel</a>
            <a onClick={(e) => { e.preventDefault(); navigate({ page: "products", filter: { isNew: true } }); }} href="#">New&nbsp;arrivals</a>
            <a className={isActive("journal") || isActive("article") ? "active" : ""} onClick={(e) => { e.preventDefault(); navigate({ page: "journal" }); }} href="#">Journal</a>
            <a className={isActive("guides") || isActive("guide") ? "active" : ""} onClick={(e) => { e.preventDefault(); navigate({ page: "guides" }); }} href="#">Guides</a>
            <a className={isActive("recipes") || isActive("recipe") ? "active" : ""} onClick={(e) => { e.preventDefault(); navigate({ page: "recipes" }); }} href="#">Recipes</a>
          </nav>
          <a className="nav-logo" onClick={(e) => { e.preventDefault(); navigate({ page: "home" }); }} href="#" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            {/* AGSAIL circular mark */}
            <svg width="32" height="32" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
              <circle cx="21" cy="21" r="19" stroke="#17b8c8" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.7"/>
              <polygon points="21,9 14.5,30 17.5,30 21,17 24.5,30 27.5,30" fill="#5cb85c"/>
              <polygon points="16.5,24.5 25.5,24.5 24.5,21.5 17.5,21.5" fill="#ea6c1a" opacity="0.9"/>
            </svg>
            <span>AGSAIL<span className="amp" style={{ fontStyle: "italic", color: "var(--teal)", fontSize: "0.7em", verticalAlign: "super" }}>™</span></span>
          </a>
          <div className="nav-actions">
            <button className="nav-icon-btn" aria-label="Search" onClick={() => setSearchOpen(s => !s)}>
              <Icon name="search" />
            </button>
            <button className="nav-icon-btn" aria-label="Account">
              <Icon name="user" />
            </button>
            <button className="nav-icon-btn" aria-label="Wishlist" onClick={() => navigate({ page: "products", filter: { wishlist: true } })}>
              <Icon name="heart" />
              {wishlistCount > 0 && <span className="nav-cart-count">{wishlistCount}</span>}
            </button>
            <button className="nav-icon-btn" aria-label="Cart" onClick={() => navigate({ page: "cart" })}>
              <Icon name="bag" />
              {cartCount > 0 && <span className="nav-cart-count">{cartCount}</span>}
            </button>
          </div>
        </div>
        {searchOpen && (
          <div style={{ padding: "12px 0 18px", borderTop: "1px solid var(--line)", animation: "fadeUp 0.2s" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Icon name="search" size={20} />
              <input
                autoFocus
                placeholder="Search tents, jackets, knives…"
                style={{ flex: 1, border: "none", background: "none", fontSize: 18, outline: "none", padding: "8px 0" }}
              />
              <button onClick={() => setSearchOpen(false)} className="nav-icon-btn"><Icon name="x" /></button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

// ============ FOOTER ============
const Footer = ({ navigate }) => {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (email.includes("@")) { setSubscribed(true); setTimeout(() => { setEmail(""); setSubscribed(false); }, 3500); }
  };
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
              <svg width="40" height="40" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="21" cy="21" r="19" stroke="#17b8c8" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.7"/>
                <polygon points="21,9 14.5,30 17.5,30 21,17 24.5,30 27.5,30" fill="#5cb85c"/>
                <polygon points="16.5,24.5 25.5,24.5 24.5,21.5 17.5,21.5" fill="#ea6c1a" opacity="0.9"/>
              </svg>
              <div className="serif-display" style={{ fontSize: 32, lineHeight: 1 }}>AGSAIL<span className="amp" style={{ fontStyle: "italic", color: "var(--teal)", fontSize: "0.6em", verticalAlign: "super" }}>™</span></div>
            </div>
            <div style={{ fontSize: 11, fontFamily: "'Geist Mono', monospace", letterSpacing: "0.16em", color: "var(--teal)", marginBottom: 12, opacity: 0.9 }}>LIVE · EXPLORE · PASSION</div>
            <p style={{ fontSize: 14, opacity: 0.7, maxWidth: 320, marginTop: 8, lineHeight: 1.6 }}>
              Outdoor goods designed in Singapore for the climate we live in. Home, adventure, office &amp; everyday — built once. Repaired forever.
            </p>
            <form onSubmit={submit} style={{ marginTop: 28, display: "flex", gap: 0, maxWidth: 360 }}>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1, padding: "14px 16px",
                  background: "transparent", border: "1px solid rgba(245,240,232,0.3)",
                  color: "var(--cream)", fontSize: 14, outline: "none"
                }}
              />
              <button type="submit" className="btn btn-amber" style={{ padding: "14px 18px" }}>
                {subscribed ? <><Icon name="check" size={16}/> Joined</> : <Icon name="arrow-right" size={16} />}
              </button>
            </form>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate({ page: "products", filter: { category: "tents" } }); }}>Shelter</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate({ page: "products", filter: { category: "hiking" } }); }}>Hiking</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate({ page: "products", filter: { category: "apparel" } }); }}>Apparel</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate({ page: "products", filter: { category: "lighting" } }); }}>Light & Power</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate({ page: "products", filter: { category: "cooking" } }); }}>Cookware</a></li>
            </ul>
          </div>
          <div>
            <h4>Service</h4>
            <ul>
              <li><a href="#">Lifetime repairs</a></li>
              <li><a href="#">Shipping</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">Care guides</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              <li><a href="#">Our story</a></li>
              <li><a href="#">Field journal</a></li>
              <li><a href="#">Materials</a></li>
              <li><a href="#">Showroom</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>
          <div>
            <h4>Visit</h4>
            <p style={{ fontSize: 14, opacity: 0.7, lineHeight: 1.6, margin: 0 }}>
              42 Carpenter Street<br/>
              Singapore 059919<br/><br/>
              Tue–Sun · 11–7
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ag&amp;sail PTE. LTD.</span>
          <span>SINGAPORE · CRAFTED IN SE ASIA</span>
        </div>
      </div>
    </footer>
  );
};

// ============ PRODUCT CARD ============
const ProductCard = ({ product, navigate, wishlist, toggleWishlist, layout = "grid" }) => {
  const [hover, setHover] = React.useState(false);
  const [imgIdx, setImgIdx] = React.useState(0);
  const inWishlist = wishlist.includes(product.id);

  React.useEffect(() => {
    if (hover && product.images.length > 1) {
      const t = setTimeout(() => setImgIdx(1), 150);
      return () => clearTimeout(t);
    } else {
      setImgIdx(0);
    }
  }, [hover]);

  const onClick = (e) => {
    e.preventDefault();
    navigate({ page: "product", id: product.id });
  };

  if (layout === "list") {
    return (
      <a
        href="#"
        onClick={onClick}
        className="product-card-list"
      >
        <div className="product-card-list-img">
          <img src={product.images[0]} alt={product.name} loading="lazy" />
        </div>
        <div className="product-card-list-body">
          <div>
            <div className="overline" style={{ color: "var(--muted)" }}>{product.categoryName}</div>
            <h3 className="serif" style={{ fontSize: 26, margin: "8px 0 12px", lineHeight: 1.1 }}>{product.name}</h3>
            <p style={{ color: "var(--muted)", fontSize: 14, margin: 0, maxWidth: 480 }}>{product.shortDescription}</p>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginTop: 24 }}>
            <div>
              <div className="serif" style={{ fontSize: 22 }}>{fmt(product.price)}</div>
              {product.compareAt && <div style={{ fontSize: 12, textDecoration: "line-through", color: "var(--muted)" }}>{fmt(product.compareAt)}</div>}
            </div>
            <button className="btn btn-outline" style={{ padding: "10px 18px", fontSize: 13 }}>View →</button>
          </div>
        </div>
      </a>
    );
  }

  return (
    <a
      href="#"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="product-card"
    >
      <div className="product-card-img-wrap">
        <img
          src={product.images[imgIdx] || product.images[0]}
          alt={product.name}
          loading="lazy"
          style={{ transform: hover ? "scale(1.03)" : "scale(1)" }}
        />
        <div className="product-card-tags">
          {product.isNew && <span className="tag tag-amber">New</span>}
          {product.compareAt && <span className="tag tag-sale">Sale</span>}
          {!product.inStock && <span className="tag tag-green">Sold out</span>}
        </div>
        <button
          className="product-card-wish"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product.id); }}
          aria-label="Toggle wishlist"
          style={{ color: inWishlist ? "var(--amber)" : "var(--ink)" }}
        >
          <Icon name={inWishlist ? "heart-fill" : "heart"} size={16} />
        </button>
        <div className={`product-card-quick ${hover ? "show" : ""}`}>
          Quick view <Icon name="arrow-right" size={14} />
        </div>
        {product.amazonOnly && (
          <div className="amz-badge"><span className="dot"/> Amazon Exclusive</div>
        )}
      </div>
      <div className="product-card-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
          <div className="overline" style={{ color: "var(--muted)" }}>{product.categoryName}</div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 11, color: "var(--muted)" }} className="mono">
            <Icon name="star" size={11} /> {product.rating.toFixed(1)}
          </div>
        </div>
        <h3 className="serif" style={{ fontSize: 20, margin: "6px 0 8px", lineHeight: 1.15 }}>{product.name}</h3>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span className="serif" style={{ fontSize: 18 }}>{fmt(product.price)}</span>
          {product.compareAt && <span style={{ fontSize: 13, textDecoration: "line-through", color: "var(--muted)" }}>{fmt(product.compareAt)}</span>}
        </div>
      </div>
      {product.amazonUrl && (
        <div className="product-card-amz-strip" onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.open(product.amazonUrl, '_blank'); }}>
          <span style={{ display: "flex", gap: 6, alignItems: "center", color: "var(--muted)" }}>
            <span className="prime-check"></span> · ★ {product.amazonRating}
          </span>
          <span className="amz-buy">Buy on <span className="amazon-logo"><span className="a">amazon</span><span className="smile">✓</span></span> →</span>
        </div>
      )}
    </a>
  );
};

Object.assign(window, { fmt, Icon, Stars, Nav, Footer, ProductCard });
