// Product Detail page — exposes window.ProductPage

const ProductPage = ({ navigate, ctx, route }) => {
  const { PRODUCTS, REVIEWS } = window.AGSAIL_DATA;
  const product = PRODUCTS.find(p => p.id === route.id) || PRODUCTS[0];
  const inWishlist = ctx.wishlist.includes(product.id);

  const [imgIdx, setImgIdx] = React.useState(0);
  const [variants, setVariants] = React.useState(() => {
    const init = {};
    Object.keys(product.variants || {}).forEach(k => { init[k] = product.variants[k][0]; });
    return init;
  });
  const [qty, setQty] = React.useState(1);
  const [tab, setTab] = React.useState("description");
  const [lightbox, setLightbox] = React.useState(false);

  React.useEffect(() => {
    setImgIdx(0);
    const init = {};
    Object.keys(product.variants || {}).forEach(k => { init[k] = product.variants[k][0]; });
    setVariants(init);
    setQty(1);
    window.scrollTo({ top: 0 });
  }, [product.id]);

  const reviews = REVIEWS[product.id] || [];
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  const addToCart = () => {
    ctx.addToCart(product, variants, qty);
  };

  return (
    <div className="pdp fade-up">
      <div className="container">
        <div className="crumbs" style={{ marginBottom: 24 }}>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate({ page: "home" }); }}>Home</a>
          {" / "}
          <a href="#" onClick={(e) => { e.preventDefault(); navigate({ page: "products" }); }}>Shop</a>
          {" / "}
          <a href="#" onClick={(e) => { e.preventDefault(); navigate({ page: "products", filter: { category: product.category } }); }}>{product.categoryName}</a>
          {" / "}
          <span style={{ color: "var(--ink)" }}>{product.name}</span>
        </div>

        <div className="pdp-grid">
          <div className="pdp-gallery">
            <div className="pdp-thumbs">
              {product.images.map((src, i) => (
                <div key={i} className={`pdp-thumb ${i === imgIdx ? "active" : ""}`} onClick={() => setImgIdx(i)}>
                  <img src={src} alt="" />
                </div>
              ))}
            </div>
            <div className="pdp-main" onClick={() => setLightbox(true)}>
              <img src={product.images[imgIdx]} alt={product.name} />
              <div style={{ position: "absolute", bottom: 16, right: 16, background: "rgba(245,240,232,0.92)", padding: "6px 10px", fontFamily: "Geist Mono", fontSize: 11, letterSpacing: "0.1em" }}>
                {String(imgIdx + 1).padStart(2, "0")} / {String(product.images.length).padStart(2, "0")}
              </div>
            </div>
          </div>

          <div className="pdp-info">
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              <span className="overline" style={{ color: "var(--muted)" }}>{product.categoryName}</span>
              {product.isNew && <span className="tag tag-amber">New</span>}
              {!product.inStock && <span className="tag tag-green">Sold out</span>}
            </div>
            <h1>{product.name}</h1>
            <div className="pdp-rating">
              <Stars rating={product.rating} />
              <span>{product.rating.toFixed(1)} · {product.reviewCount} reviews</span>
            </div>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: "var(--ink)", margin: "0 0 24px" }}>{product.shortDescription}</p>

            <div className="pdp-price">
              <span className="now">{fmt(product.price)}</span>
              {product.compareAt && <span className="was">{fmt(product.compareAt)}</span>}
              {product.compareAt && <span className="tag tag-sale" style={{ marginLeft: 4 }}>Save {fmt(product.compareAt - product.price)}</span>}
            </div>

            {Object.entries(product.variants || {}).map(([key, opts]) => (
              <div key={key} className="variant-section">
                <div className="variant-label">
                  <span>{key}</span>
                  <span className="picked">{variants[key]}</span>
                </div>
                <div className="variant-options">
                  {opts.map(o => (
                    <button
                      key={o}
                      className={`variant-chip ${variants[key] === o ? "active" : ""}`}
                      onClick={() => setVariants(v => ({ ...v, [key]: o }))}
                    >{o}</button>
                  ))}
                </div>
              </div>
            ))}

            <div className="variant-section">
              <div className="variant-label"><span>Quantity</span></div>
              <div className="qty-stepper">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}><Icon name="minus" size={14} /></button>
                <input value={qty} onChange={(e) => setQty(Math.max(1, +e.target.value || 1))} />
                <button onClick={() => setQty(q => q + 1)}><Icon name="plus" size={14} /></button>
              </div>
            </div>

            <div className="pdp-actions">
              <button className="btn btn-primary btn-lg btn-block" onClick={addToCart} disabled={!product.inStock}>
                <Icon name="bag" size={16} /> {product.inStock ? `Add to bag — ${fmt(product.price * qty)}` : "Sold out"}
              </button>
              <button className="btn btn-outline" onClick={() => ctx.toggleWishlist(product.id)} style={{ padding: "18px", color: inWishlist ? "var(--amber)" : "var(--ink)", borderColor: inWishlist ? "var(--amber)" : "var(--ink)" }}>
                <Icon name={inWishlist ? "heart-fill" : "heart"} size={16} />
              </button>
            </div>

            {product.amazonUrl && (
              <div className="amazon-box">
                <div className="amazon-box-icon">a</div>
                <div className="amazon-box-text">
                  <div className="t1">Also on Amazon — ★ {product.amazonRating} ({product.amazonReviews?.toLocaleString()} reviews)</div>
                  <div className="t2">{product.amazonPrime && <><span className="prime-check"></span> · </>}Free 1-day delivery</div>
                </div>
                <button className="btn btn-amazon" onClick={() => window.open(product.amazonUrl, '_blank')}>
                  Buy on <span className="amazon-logo"><span className="a">amazon</span><span className="smile">✓</span></span>
                </button>
              </div>
            )}

            <div className="pdp-meta">
              <div className="pdp-meta-row"><Icon name="truck" size={16} /> Free Singapore shipping. Delivers in 1–2 business days.</div>
              <div className="pdp-meta-row"><Icon name="shield" size={16} /> Lifetime repair guarantee. We'll mend it forever.</div>
              <div className="pdp-meta-row"><Icon name="check" size={16} /> 30-day no-questions returns.</div>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="pdp-tabs">
          <div className="pdp-tabs-head">
            {["description", "specifications", "reviews", "care"].map(t => (
              <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>
                {t} {t === "reviews" && `(${product.reviewCount})`}
              </button>
            ))}
          </div>
          <div className="pdp-tabs-body">
            {tab === "description" && <p>{product.description}</p>}
            {tab === "specifications" && (
              <div className="specs-grid">
                {product.specs.map((s, i) => (
                  <div key={i}><span className="k">{s.label}</span><span>{s.value}</span></div>
                ))}
              </div>
            )}
            {tab === "reviews" && (
              <div>
                {reviews.length === 0 && <p style={{ color: "var(--muted)" }}>No written reviews yet for this product. {product.reviewCount} customers gave it {product.rating} stars.</p>}
                {reviews.map((r, i) => (
                  <div key={i} className="review-card">
                    <div>
                      <Stars rating={r.rating} />
                      <div className="meta" style={{ marginTop: 6 }}>{r.author} · {r.date}</div>
                    </div>
                    <div>
                      <h4>{r.title}</h4>
                      <p>{r.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {tab === "care" && (
              <div>
                <p>Wash cool, hang dry, store loose. For repairs: drop your gear at 42 Carpenter Street, or post it to us prepaid via the form on our Service page. Most fixes turn around in 7–10 days.</p>
                <p style={{ marginTop: 16 }}>For waterproof goods, refresh the DWR with a wash-in treatment every 12 months — we sell ours in the cookware section.</p>
              </div>
            )}
          </div>
        </div>

        {/* RELATED */}
        {related.length > 0 && (
          <div style={{ marginTop: 32 }}>
            <div className="section-head">
              <h2 className="serif-display">You might also <em style={{ fontStyle: "italic", color: "var(--amber)" }}>need.</em></h2>
            </div>
            <div className="featured-grid">
              {related.map(p => <ProductCard key={p.id} product={p} navigate={navigate} wishlist={ctx.wishlist} toggleWishlist={ctx.toggleWishlist} />)}
            </div>
          </div>
        )}
      </div>

      {/* LIGHTBOX */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(false)}>
          <button className="lightbox-close" onClick={() => setLightbox(false)}><Icon name="x" size={20} /></button>
          <button className="lightbox-nav prev" onClick={(e) => { e.stopPropagation(); setImgIdx(i => (i - 1 + product.images.length) % product.images.length); }}><Icon name="arrow-left" size={20} /></button>
          <img className="lightbox-img" src={product.images[imgIdx]} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lightbox-nav next" onClick={(e) => { e.stopPropagation(); setImgIdx(i => (i + 1) % product.images.length); }}><Icon name="arrow-right" size={20} /></button>
        </div>
      )}
    </div>
  );
};

window.ProductPage = ProductPage;
