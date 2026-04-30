// AGSail — Product Detail page
function DetailPage({ slug }) {
  const { PRODUCTS, REVIEWS } = window.AGSAIL_DATA;
  const product = PRODUCTS.find(p => p.slug === slug) || PRODUCTS[0];
  const { addToCart, toggleWish, wishlist } = useStore();
  const { push } = useToast();
  const wished = wishlist.includes(product.id);

  const [activeImg, setActiveImg] = useState(0);
  const [size, setSize] = useState(product.variants?.size?.[0] || null);
  const [colour, setColour] = useState(product.variants?.colour?.[0] || null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("desc");
  const [lightbox, setLightbox] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const galleryRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!galleryRef.current) return;
      const r = galleryRef.current.getBoundingClientRect();
      setShowSticky(r.bottom < 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset state when product changes
  useEffect(() => {
    setActiveImg(0); setQty(1); setTab("desc");
    setSize(product.variants?.size?.[0] || null);
    setColour(product.variants?.colour?.[0] || null);
  }, [product.id]);

  const onAdd = () => {
    addToCart(product, { qty, size, colour });
    push(`Added · ${product.name}${qty > 1 ? ` × ${qty}` : ""}`);
  };

  const reviews = REVIEWS[product.id] || [
    { author: "Field tester", rating: 5, date: "Apr 2026", title: "Worth the wait", body: "Lives up to the claims. We'll update once it's been through a full season." },
  ];

  const related = PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3);
  const relFill = related.length < 3 ? PRODUCTS.filter(p => p.id !== product.id && !related.includes(p)).slice(0, 3 - related.length) : [];
  const relatedAll = [...related, ...relFill];

  return (
    <main className="bg-[var(--ag-cream)] text-[var(--ag-ink)]">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-8 text-[11px] tracking-[0.18em] uppercase font-sans opacity-60">
        <Link to="/" className="hover:opacity-100">Home</Link> / <Link to="/products" className="hover:opacity-100">{product.categoryName}</Link> / <span className="opacity-100">{product.name}</span>
      </div>

      <section ref={galleryRef} className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-8 pb-20 grid grid-cols-12 gap-10 lg:gap-16">
        {/* Gallery */}
        <div className="col-span-12 lg:col-span-7">
          <div className="grid grid-cols-12 gap-3">
            {/* Thumbnails */}
            <div className="col-span-2 hidden md:flex flex-col gap-3">
              {product.images.map((src, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  className={`relative aspect-[4/5] overflow-hidden border-2 transition-colors ${activeImg === i ? "border-[var(--ag-ink)]" : "border-transparent opacity-70 hover:opacity-100"}`}>
                  <img src={src} alt="" className="absolute inset-0 w-full h-full object-cover"/>
                </button>
              ))}
            </div>
            {/* Main */}
            <div className="col-span-12 md:col-span-10">
              <button onClick={() => setLightbox(true)} className="block w-full aspect-[4/5] overflow-hidden bg-[var(--ag-ink)]/5 group cursor-zoom-in">
                <img src={product.images[activeImg]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"/>
              </button>
              <div className="md:hidden flex gap-2 mt-3">
                {product.images.map((_, i) => (
                  <button key={i} onClick={() => setActiveImg(i)} className={`flex-1 h-1 ${activeImg === i ? "bg-[var(--ag-ink)]" : "bg-[var(--ag-ink)]/20"}`}/>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-[100px]">
            <div className="text-[10px] tracking-[0.32em] uppercase font-sans opacity-60">{product.categoryName} · {product.id.toUpperCase()}</div>
            <h1 className="font-display text-[44px] md:text-[56px] leading-[0.95] tracking-[-0.02em] mt-3">{product.name}</h1>
            <div className="flex items-center gap-3 mt-4 text-[13px] font-sans">
              <Stars rating={product.rating} size={14} className="text-[var(--ag-amber)]"/>
              <span className="opacity-70">{product.rating} · {product.reviewCount} reviews</span>
            </div>
            <div className="flex items-baseline gap-3 mt-6">
              <div className="font-display text-[36px] tabular-nums">{fmt(product.price)}</div>
              {product.compareAt && <div className="font-sans text-[16px] line-through opacity-50 tabular-nums">{fmt(product.compareAt)}</div>}
              {product.compareAt && <div className="text-[10px] tracking-[0.2em] uppercase font-sans bg-[var(--ag-amber)] text-[var(--ag-ink)] px-2 py-1">Save {fmt(product.compareAt - product.price)}</div>}
            </div>
            <p className="font-sans text-[15px] leading-relaxed opacity-85 mt-6">{product.shortDescription}</p>

            {/* Variants */}
            {product.variants?.colour && (
              <VariantBlock label="Colour" value={colour}>
                <div className="flex flex-wrap gap-2">
                  {product.variants.colour.map(c => (
                    <button key={c} onClick={() => setColour(c)}
                      className={`px-4 py-2.5 text-[13px] font-sans border transition-colors ${colour === c ? "border-[var(--ag-ink)] bg-[var(--ag-ink)] text-[var(--ag-cream)]" : "border-[var(--ag-ink)]/30 hover:border-[var(--ag-ink)]"}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </VariantBlock>
            )}

            {product.variants?.size && (
              <VariantBlock label="Size" value={size} extra={<a href="#" className="text-[11px] tracking-[0.16em] uppercase opacity-60 hover:opacity-100 underline">Size guide</a>}>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {product.variants.size.map(s => (
                    <button key={s} onClick={() => setSize(s)}
                      className={`py-3 text-[13px] font-sans border transition-colors ${size === s ? "border-[var(--ag-ink)] bg-[var(--ag-ink)] text-[var(--ag-cream)]" : "border-[var(--ag-ink)]/30 hover:border-[var(--ag-ink)]"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </VariantBlock>
            )}

            {/* Qty + CTA */}
            <div className="mt-8 flex items-stretch gap-3">
              <div className="flex items-center border border-[var(--ag-ink)]/30">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-12 h-14 inline-flex items-center justify-center hover:bg-[var(--ag-ink)]/5" aria-label="Decrease">
                  <Icon.Minus className="w-4 h-4"/>
                </button>
                <span className="w-10 text-center font-sans tabular-nums text-[15px]">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="w-12 h-14 inline-flex items-center justify-center hover:bg-[var(--ag-ink)]/5" aria-label="Increase">
                  <Icon.Plus className="w-4 h-4"/>
                </button>
              </div>
              <button onClick={onAdd} disabled={!product.inStock}
                className="flex-1 bg-[var(--ag-ink)] text-[var(--ag-cream)] py-4 font-sans text-[13px] tracking-[0.18em] uppercase font-medium hover:bg-[var(--ag-amber)] hover:text-[var(--ag-ink)] transition-colors disabled:opacity-50">
                {product.inStock ? `Add to cart · ${fmt(product.price * qty)}` : "Sold out"}
              </button>
              <button onClick={() => toggleWish(product.id)} aria-label="Wishlist"
                className={`w-14 inline-flex items-center justify-center border transition-colors ${wished ? "bg-[var(--ag-amber)] border-[var(--ag-amber)] text-[var(--ag-ink)]" : "border-[var(--ag-ink)]/30 hover:border-[var(--ag-ink)]"}`}>
                <Icon.Heart filled={wished} className="w-5 h-5"/>
              </button>
            </div>

            {/* Trust strip */}
            <ul className="mt-8 grid grid-cols-1 gap-2 font-sans text-[13px] opacity-85">
              <li className="flex items-center gap-3"><Icon.Truck className="w-4 h-4 text-[var(--ag-amber)]"/> Free SG shipping over S$120 · ships in 1–2 days</li>
              <li className="flex items-center gap-3"><Icon.Award className="w-4 h-4 text-[var(--ag-amber)]"/> Lifetime repair guarantee</li>
              <li className="flex items-center gap-3"><Icon.Leaf className="w-4 h-4 text-[var(--ag-amber)]"/> Carbon-neutral delivery, 1% to wild places</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="border-t border-[var(--ag-ink)]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16">
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-12 md:col-span-3">
              <div className="md:sticky md:top-[100px] flex md:flex-col gap-px bg-[var(--ag-ink)]/15">
                {[
                  ["desc", "Description"],
                  ["specs", "Specifications"],
                  ["reviews", `Reviews · ${product.reviewCount}`],
                ].map(([id, label]) => (
                  <button key={id} onClick={() => setTab(id)}
                    className={`flex-1 md:flex-none px-5 py-4 text-left font-sans text-[13px] tracking-[0.08em] transition-colors ${tab === id ? "bg-[var(--ag-ink)] text-[var(--ag-cream)]" : "bg-[var(--ag-cream)] hover:bg-[var(--ag-ink)]/5"}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="col-span-12 md:col-span-9 md:col-start-5 lg:col-start-5">
              {tab === "desc" && (
                <div className="max-w-2xl">
                  <h2 className="font-display text-[36px] md:text-[48px] leading-[1] tracking-[-0.01em]">A piece of gear, properly considered.</h2>
                  <p className="font-sans text-[16px] leading-[1.7] opacity-85 mt-6">{product.description}</p>
                  <p className="font-sans text-[16px] leading-[1.7] opacity-85 mt-4">Every {product.name.split(" ")[0]} is hand-finished and inspected before it leaves our Tras Street workshop. Carries our standard lifetime repair guarantee — send it back any time, and we'll do what we can.</p>
                </div>
              )}
              {tab === "specs" && (
                <dl className="max-w-2xl divide-y divide-[var(--ag-ink)]/15">
                  {product.specs.map(s => (
                    <div key={s.label} className="grid grid-cols-3 gap-6 py-5">
                      <dt className="col-span-1 font-sans text-[11px] tracking-[0.18em] uppercase opacity-60">{s.label}</dt>
                      <dd className="col-span-2 font-sans text-[15px]">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {tab === "reviews" && (
                <div className="max-w-2xl">
                  <div className="flex items-end gap-6 pb-6 border-b border-[var(--ag-ink)]/15">
                    <div>
                      <div className="font-display text-[64px] leading-none tabular-nums">{product.rating}</div>
                      <Stars rating={product.rating} size={16} className="text-[var(--ag-amber)] mt-2"/>
                      <div className="font-sans text-[12px] opacity-60 mt-1">based on {product.reviewCount} reviews</div>
                    </div>
                    <div className="flex-1"/>
                    <button className="font-sans text-[12px] tracking-[0.16em] uppercase border-b border-[var(--ag-ink)] pb-1 hover:text-[var(--ag-amber)] hover:border-[var(--ag-amber)] transition-colors">Write a review</button>
                  </div>
                  <ul className="divide-y divide-[var(--ag-ink)]/15">
                    {reviews.map((r, i) => (
                      <li key={i} className="py-8">
                        <div className="flex items-baseline justify-between gap-3 mb-2">
                          <Stars rating={r.rating} size={13} className="text-[var(--ag-amber)]"/>
                          <span className="text-[11px] tracking-[0.16em] uppercase font-sans opacity-60">{r.date}</span>
                        </div>
                        <h4 className="font-display text-[22px] leading-tight">{r.title}</h4>
                        <p className="font-sans text-[15px] leading-relaxed opacity-85 mt-2">{r.body}</p>
                        <div className="font-sans text-[12px] opacity-60 mt-3">— {r.author}, verified buyer</div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-[var(--ag-ink)] text-[var(--ag-cream)] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex items-end justify-between mb-12 gap-6">
            <div>
              <div className="text-[10px] tracking-[0.32em] uppercase font-sans opacity-60 mb-3">— Pairs well with</div>
              <h2 className="font-display text-[40px] md:text-[60px] leading-[0.95] tracking-[-0.02em]">You might also <span className="italic font-light text-[var(--ag-amber)]">like</span>.</h2>
            </div>
            <Link to="/products" className="font-sans text-[12px] tracking-[0.16em] uppercase border-b border-[var(--ag-cream)] pb-1 hover:text-[var(--ag-amber)] hover:border-[var(--ag-amber)] transition-colors hidden md:inline-block">All goods →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedAll.map(p => <div key={p.id} className="text-[var(--ag-cream)] [&_h3]:!text-[var(--ag-cream)]"><RelatedCard product={p}/></div>)}
          </div>
        </div>
      </section>

      {/* Sticky mobile add bar */}
      {showSticky && (
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-[var(--ag-cream)] border-t border-[var(--ag-ink)]/15 shadow-2xl lg:hidden">
          <div className="px-4 py-3 flex items-center gap-3">
            <img src={product.images[0]} alt="" className="w-12 h-12 object-cover"/>
            <div className="flex-1 min-w-0">
              <div className="font-display text-[15px] truncate">{product.name}</div>
              <div className="font-sans text-[13px] tabular-nums">{fmt(product.price)}</div>
            </div>
            <button onClick={onAdd} disabled={!product.inStock}
              className="bg-[var(--ag-ink)] text-[var(--ag-cream)] px-5 py-3 font-sans text-[12px] tracking-[0.16em] uppercase">
              Add
            </button>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-[80] bg-[var(--ag-ink)]/95 flex items-center justify-center p-6" onClick={() => setLightbox(false)}>
          <button onClick={() => setLightbox(false)} className="absolute top-6 right-6 text-[var(--ag-cream)] p-2"><Icon.X className="w-7 h-7"/></button>
          <button onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg - 1 + product.images.length) % product.images.length); }} className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--ag-cream)] p-3 bg-[var(--ag-cream)]/10 hover:bg-[var(--ag-cream)]/20 rounded-full"><Icon.ArrowLeft className="w-5 h-5"/></button>
          <button onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg + 1) % product.images.length); }} className="absolute right-6 top-1/2 -translate-y-1/2 text-[var(--ag-cream)] p-3 bg-[var(--ag-cream)]/10 hover:bg-[var(--ag-cream)]/20 rounded-full"><Icon.ArrowRight className="w-5 h-5"/></button>
          <img src={product.images[activeImg]} alt="" className="max-w-full max-h-full object-contain" onClick={e => e.stopPropagation()}/>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[var(--ag-cream)] font-sans text-[12px] tracking-[0.18em] uppercase">{activeImg + 1} / {product.images.length}</div>
        </div>
      )}
    </main>
  );
}

function VariantBlock({ label, value, extra, children }) {
  return (
    <div className="mt-7">
      <div className="flex items-center justify-between mb-3">
        <div className="font-sans text-[11px] tracking-[0.18em] uppercase">
          <span className="opacity-60">{label} · </span><span>{value}</span>
        </div>
        {extra}
      </div>
      {children}
    </div>
  );
}

function RelatedCard({ product }) {
  return (
    <Link to={`/products/${product.slug}`} className="group block">
      <div className="aspect-[4/5] overflow-hidden bg-[var(--ag-cream)]/10">
        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"/>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <div>
          <div className="text-[10px] tracking-[0.2em] uppercase font-sans opacity-60">{product.categoryName}</div>
          <h3 className="font-display text-[20px] leading-tight mt-1">{product.name}</h3>
        </div>
        <div className="font-display text-[18px] tabular-nums shrink-0">{fmt(product.price)}</div>
      </div>
    </Link>
  );
}

window.DetailPage = DetailPage;
