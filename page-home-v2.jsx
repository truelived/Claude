// Homepage v2 — sporty/editorial blend with motion + multimedia + Amazon
const HomePageV2 = ({ navigate, ctx }) => {
  const { CATEGORIES, PRODUCTS } = window.AGSAIL_DATA;
  const featured = PRODUCTS.filter(p => p.isFeatured).slice(0, 3);
  const allFeatured = PRODUCTS.slice(0, 8);
  const [activeCat, setActiveCat] = React.useState("all");
  const [compareX, setCompareX] = React.useState(50);
  const compareRef = React.useRef(null);

  // Scroll reveal observer
  React.useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
    }, { threshold: 0.12 });
    document.querySelectorAll(".scroll-reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const onCompareMove = (e) => {
    if (!compareRef.current) return;
    const rect = compareRef.current.getBoundingClientRect();
    const x = ((e.touches?.[0]?.clientX ?? e.clientX) - rect.left) / rect.width * 100;
    setCompareX(Math.max(0, Math.min(100, x)));
  };
  const [compareDrag, setCompareDrag] = React.useState(false);

  const tickerItems = [
    { who: "Maya", where: "SG", what: "Bukit Timah 2P Tent", t: "2m ago" },
    { who: "James", where: "KL", what: "Switchback 38 Pack", t: "4m ago" },
    { who: "Lin", where: "HK", what: "Coastal Merino Crew", t: "7m ago" },
    { who: "Aiko", where: "TYO", what: "Field Stove No. 2", t: "9m ago" },
    { who: "Ravi", where: "BLR", what: "Pulau Ubin Hardshell", t: "12m ago" },
    { who: "Sara", where: "JKT", what: "Lantern 04 Solar", t: "15m ago" },
  ];

  const filteredFeatured = activeCat === "all" ? allFeatured : allFeatured.filter(p => p.category === activeCat);

  return (
    <div className="fade-up">
      {/* HERO V2 */}
      <section className="hero-v2">
        <div className="hero-v2-img"></div>
        <div className="container hero-v2-content">
          <div className="hero-v2-top">
            <div className="live"><span className="dot"></span> LIVE · 2,847 SHOPPING NOW</div>
            <div>ISSUE 04 / SEASON 02 · 2026</div>
          </div>
          <div>
            <div className="marker"></div>
            <div className="overline" style={{ opacity: 0.7, marginBottom: 8 }}>The Spring Collection</div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: "0.18em", color: "var(--teal)", marginBottom: 20, opacity: 0.9 }}>
              LIVE · EXPLORE · PASSION
            </div>
            <h1>
              Move <em>further,</em><br/>
              feel <span className="shimmer-text">lighter.</span>
            </h1>
            <p style={{ fontSize: 18, opacity: 0.85, maxWidth: 480, margin: "0 0 8px", lineHeight: 1.5 }}>
              Outdoor goods designed in Singapore. Home improvements, adventure gear, office essentials &amp; everyday lifestyle — now worldwide via our store and Amazon.
            </p>
            <div className="hero-v2-cta">
              <button className="btn btn-amber btn-lg" onClick={() => navigate({ page: "products" })}>
                Shop the collection <Icon name="arrow-right" size={16} />
              </button>
              <button className="btn btn-amazon btn-lg" onClick={() => window.open('https://www.amazon.com/stores/agsail', '_blank')}>
                <span className="amazon-logo"><span className="a">amazon</span><span className="smile">✓</span></span> Visit our store
              </button>
              <button className="btn btn-outline-cream btn-lg" onClick={() => navigate({ page: "product", id: "p001" })}>
                <Icon name="play" size={12} /> Watch the film
              </button>
            </div>
          </div>
        </div>
        <div className="hero-floating" onClick={() => navigate({ page: "product", id: "p005" })}>
          <img src="https://picsum.photos/seed/agsail-p005a/200/250" />
          <div>
            <div className="label">Bestseller · 156 reviews</div>
            <div className="name">Field Stove No. 2</div>
            <div className="price-row">
              <span className="serif" style={{ fontSize: 16 }}>S$145</span>
              <span style={{ fontSize: 11, color: "var(--amber)", fontWeight: 600 }}>★ 4.8</span>
            </div>
          </div>
        </div>
        <div className="hero-scroll"><span>SCROLL</span><div className="line"></div></div>
      </section>

      {/* LIVE TICKER */}
      <div className="live-ticker">
        <div className="live-ticker-track">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((t, i) => (
            <span key={i} className="live-ticker-item">
              <span className="dot"></span>
              <span className="accent">{t.who} in {t.where}</span> just bought <strong>{t.what}</strong>
              <span style={{ opacity: 0.5 }}>· {t.t}</span>
            </span>
          ))}
        </div>
      </div>

      {/* STATS BAR */}
      <section className="stats-bar scroll-reveal">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item"><div className="num">12<em>K</em></div><div className="label">Pieces shipped</div></div>
            <div className="stat-item"><div className="num">4.8<em>★</em></div><div className="label">Avg rating</div></div>
            <div className="stat-item"><div className="num">68%</div><div className="label">Recycled materials</div></div>
            <div className="stat-item"><div className="num">∞</div><div className="label">Lifetime repairs</div></div>
          </div>
        </div>
      </section>

      {/* CATEGORY CHIPS — sporty quick filters */}
      <section style={{ padding: "64px 0 0" }}>
        <div className="container">
          <div className="section-head scroll-reveal">
            <div>
              <div className="overline" style={{ color: "var(--muted)", marginBottom: 12 }}>01 / Built for the route</div>
              <h2 className="serif-display">Find <em style={{ fontStyle: "italic", color: "var(--amber)" }}>your kit.</em></h2>
            </div>
            <button className="btn-link" onClick={() => navigate({ page: "products" })}>All collections →</button>
          </div>
          <div className="cat-chips scroll-reveal">
            <button className={`cat-chip ${activeCat === "all" ? "active" : ""}`} onClick={() => setActiveCat("all")}>
              <span className="icon-circle"><Icon name="grid" size={14}/></span> All
            </button>
            {CATEGORIES.map(c => (
              <button key={c.id} className={`cat-chip ${activeCat === c.id ? "active" : ""}`} onClick={() => setActiveCat(c.id)}>
                <span className="icon-circle"><Icon name={c.id === "tents" ? "shield" : c.id === "hiking" ? "leaf" : c.id === "apparel" ? "user" : c.id === "lighting" ? "play" : c.id === "cooking" ? "check" : "grid"} size={14} /></span>
                {c.name} <span style={{ opacity: 0.5, fontSize: 11 }}>· {c.count}</span>
              </button>
            ))}
          </div>
          <div className="featured-grid scroll-reveal" style={{ marginTop: 32, gridTemplateColumns: "repeat(4, 1fr)" }}>
            {filteredFeatured.slice(0, 4).map(p => <ProductCard key={p.id} product={p} navigate={navigate} wishlist={ctx.wishlist} toggleWishlist={ctx.toggleWishlist} />)}
          </div>
        </div>
      </section>

      {/* AMAZON STRIP */}
      <section className="amazon-strip scroll-reveal" style={{ marginTop: 96 }}>
        <div className="container">
          <div className="amazon-strip-grid">
            <div>
              <div className="overline" style={{ color: "var(--amazon)", marginBottom: 16 }}>Now on Amazon</div>
              <h2>Shop <em>everywhere</em><br/>you already shop.</h2>
              <p>Every ag&sail piece is now available on Amazon with Prime delivery. Same product, same lifetime repair guarantee — wherever you check out.</p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button className="btn btn-amazon btn-lg" onClick={() => window.open('https://www.amazon.com/stores/agsail', '_blank')}>
                  <span className="amazon-logo"><span className="a">amazon</span><span className="smile">✓</span></span> Visit our Amazon store
                  <Icon name="arrow-up-right" size={14} />
                </button>
                <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13, opacity: 0.85 }}>
                  <span className="prime-check"></span>
                  <span>Free 1-day delivery on orders over US$25</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 24, marginTop: 32, fontFamily: "Geist Mono", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.6 }}>
                <span>★ 4.8 · 3,200+ reviews</span>
                <span>Amazon's Choice · 8 products</span>
              </div>
            </div>
            <div className="amazon-strip-image-grid">
              {PRODUCTS.slice(0, 4).map(p => (
                <div key={p.id} onClick={() => navigate({ page: "product", id: p.id })}>
                  <img src={p.images[0]} alt={p.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED HERO PRODUCTS */}
      <section className="featured scroll-reveal">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="overline" style={{ color: "var(--muted)", marginBottom: 12 }}>02 / Hero pieces</div>
              <h2 className="serif-display">This season's <em style={{ fontStyle: "italic", color: "var(--amber)" }}>essentials.</em></h2>
            </div>
            <button className="btn-link" onClick={() => navigate({ page: "products" })}>Shop all →</button>
          </div>
          <div className="featured-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} navigate={navigate} wishlist={ctx.wishlist} toggleWishlist={ctx.toggleWishlist} />)}
          </div>
        </div>
      </section>

      {/* VIDEO TILES — multimedia */}
      <section style={{ padding: "0 0 96px" }}>
        <div className="container scroll-reveal">
          <div className="section-head">
            <div>
              <div className="overline" style={{ color: "var(--muted)", marginBottom: 12 }}>03 / In motion</div>
              <h2 className="serif-display">See it <em style={{ fontStyle: "italic", color: "var(--amber)" }}>in the field.</em></h2>
            </div>
          </div>
          <div className="video-grid">
            <div className="video-tile" onClick={() => alert('Video player (placeholder)')}>
              <img src="https://picsum.photos/seed/agsail-vid1/1600/1000" alt="" />
              <div className="video-runtime">04:32</div>
              <div className="video-tile-label">
                <div>
                  <div className="meta">Field Test · Borneo</div>
                  <h3>Three nights, one tent, 67mm of rain</h3>
                </div>
                <div className="play-badge"><Icon name="play" size={16}/></div>
              </div>
            </div>
            <div className="video-tile tall" onClick={() => alert('Video player (placeholder)')}>
              <img src="https://picsum.photos/seed/agsail-vid2/900/1200" alt="" />
              <div className="video-runtime">02:18</div>
              <div className="video-tile-label">
                <div>
                  <div className="meta">Studio · Carpenter St</div>
                  <h3>Inside the workshop</h3>
                </div>
                <div className="play-badge"><Icon name="play" size={16}/></div>
              </div>
            </div>
          </div>
          <div className="video-grid-2">
            {[
              { title: "Solo packraft · Pulau Ubin", meta: "Trip · 6 min", t: "06:11", seed: "vid3" },
              { title: "How we mill merino in Portugal", meta: "Process · 3 min", t: "03:04", seed: "vid4" },
              { title: "The lightest hardshell test", meta: "Gear · 5 min", t: "05:42", seed: "vid5" },
            ].map((v, i) => (
              <div key={i} className="video-tile" onClick={() => alert('Video player (placeholder)')}>
                <img src={`https://picsum.photos/seed/agsail-${v.seed}/1000/700`} />
                <div className="video-runtime">{v.t}</div>
                <div className="video-tile-label">
                  <div>
                    <div className="meta">{v.meta}</div>
                    <h3>{v.title}</h3>
                  </div>
                  <div className="play-badge"><Icon name="play" size={16}/></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARE SLIDER */}
      <section className="compare-section scroll-reveal">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="overline" style={{ color: "var(--muted)", marginBottom: 12 }}>04 / The difference</div>
              <h2 className="serif-display">Cheap rain shell <em style={{ fontStyle: "italic", color: "var(--amber)" }}>/ ours.</em></h2>
            </div>
            <p style={{ maxWidth: 320, fontSize: 14, color: "var(--muted)" }}>Drag the slider to compare a typical $80 shell after one wet season vs. our 3L hardshell. Both worn 60+ days.</p>
          </div>
          <div
            ref={compareRef}
            className="compare-frame"
            onMouseDown={() => setCompareDrag(true)}
            onMouseUp={() => setCompareDrag(false)}
            onMouseLeave={() => setCompareDrag(false)}
            onMouseMove={(e) => compareDrag && onCompareMove(e)}
            onTouchStart={() => setCompareDrag(true)}
            onTouchEnd={() => setCompareDrag(false)}
            onTouchMove={onCompareMove}
            onClick={onCompareMove}
          >
            <img className="compare-img before" src="https://picsum.photos/seed/agsail-before/1600/900" />
            <img className="compare-img after" src="https://picsum.photos/seed/agsail-after/1600/900" style={{ clipPath: `inset(0 0 0 ${compareX}%)` }} />
            <div className="compare-handle" style={{ left: compareX + "%" }}></div>
            <div className="compare-label left">Bargain shell · season 1</div>
            <div className="compare-label right">Pulau Ubin · season 1</div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL VIDEO CAROUSEL */}
      <section className="testimonials scroll-reveal">
        <div className="container">
          <div className="section-head" style={{ borderColor: "rgba(245,240,232,0.2)" }}>
            <div>
              <div className="overline" style={{ color: "var(--amber-soft)", marginBottom: 12 }}>05 / Stories from the trail</div>
              <h2 className="serif-display" style={{ color: "var(--cream)" }}>Voices in <em style={{ fontStyle: "italic", color: "var(--amber-soft)" }}>the field.</em></h2>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-outline-cream" style={{ padding: 14, width: 44 }}><Icon name="arrow-left" size={14}/></button>
              <button className="btn btn-outline-cream" style={{ padding: 14, width: 44 }}><Icon name="arrow-right" size={14}/></button>
            </div>
          </div>
          <div className="testimonial-slider">
            {[
              { name: "Maya Tan", role: "Trail runner · Singapore", quote: "I've worn the Pulau Ubin for 18 months across three monsoon seasons. It still beads water like day one.", thumb: "test1", avatar: "av1" },
              { name: "James Okafor", role: "Long-distance hiker · KL", quote: "The Switchback 38 carried me across the Annapurna circuit. Hipbelt is the best I've used at any price.", thumb: "test2", avatar: "av2" },
              { name: "Lin Chen", role: "Climber · Hong Kong", quote: "Lightweight gear that doesn't feel disposable — the merino crew has outlasted three other 'premium' brands.", thumb: "test3", avatar: "av3" },
              { name: "Aiko Sato", role: "Photographer · Tokyo", quote: "Field Stove No. 2 has cooked my breakfast on six continents. The brass takes patina like a watch.", thumb: "test4", avatar: "av4" },
            ].map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="video-thumb" onClick={() => alert('Video player (placeholder)')}>
                  <img src={`https://picsum.photos/seed/agsail-${t.thumb}/600/450`} />
                  <div className="play"><div className="play-badge"><Icon name="play" size={16}/></div></div>
                </div>
                <blockquote>"{t.quote}"</blockquote>
                <div className="author">
                  <img src={`https://picsum.photos/seed/agsail-${t.avatar}/100/100`} />
                  <div>
                    <div className="name">{t.name}</div>
                    <div className="role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE TRAIL MAP */}
      <section className="trail-map scroll-reveal">
        <div className="container">
          <div className="section-head" style={{ borderColor: "rgba(245,240,232,0.2)" }}>
            <div>
              <div className="overline" style={{ color: "var(--amber-soft)", marginBottom: 12 }}>06 / Field journal</div>
              <h2 className="serif-display" style={{ color: "var(--cream)" }}>Stories <em style={{ fontStyle: "italic", color: "var(--amber-soft)" }}>by location.</em></h2>
            </div>
            <p style={{ maxWidth: 280, fontSize: 14, opacity: 0.75 }}>Hover the pins to see where our gear has been tested.</p>
          </div>
          <div className="trail-map-frame">
            <img src="https://picsum.photos/seed/agsail-map/1600/900" alt="map" />
            <svg viewBox="0 0 1600 900" preserveAspectRatio="none">
              <path d="M 200 600 Q 400 400 600 500 T 1000 350 T 1400 200" stroke="#ea6c1a" strokeWidth="2" fill="none" strokeDasharray="6 6" opacity="0.7"/>
            </svg>
            {[
              { x: 12, y: 67, label: "Bukit Timah · 2P Tent test" },
              { x: 28, y: 55, label: "Pulau Ubin · Hardshell trial" },
              { x: 47, y: 39, label: "KL · Switchback 38 review" },
              { x: 64, y: 30, label: "Annapurna · Layer system" },
              { x: 82, y: 20, label: "Hokkaido · Cold weather edition" },
              { x: 35, y: 75, label: "Borneo · Rain test" },
            ].map((p, i) => (
              <div key={i} className="trail-pin" style={{ left: p.x + "%", top: p.y + "%" }}>
                <span className="tip">{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES (kept from v1) */}
      <section className="values scroll-reveal">
        <div className="container">
          <div className="overline" style={{ color: "var(--muted)", marginBottom: 32 }}>07 / Made to mend</div>
          <div className="values-grid">
            <div className="value-item">
              <div className="num">01</div>
              <h3>Designed in Singapore.</h3>
              <p>For tropical heat, monsoon rain, and the in-between weather most outdoor brands ignore. Field-tested within 200km of our studio.</p>
            </div>
            <div className="value-item">
              <div className="num">02</div>
              <h3>Made in small batches.</h3>
              <p>By workshops in Johor, Vietnam, Portugal, and Japan — chosen for their craft, not their margin.</p>
            </div>
            <div className="value-item">
              <div className="num">03</div>
              <h3>Repaired forever.</h3>
              <p>Drop your gear at Carpenter Street or post it in. We'll patch, re-stitch, or replace — for as long as we exist.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

window.HomePageV2 = HomePageV2;
