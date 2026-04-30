// Product Listing page — exposes window.ListingPage

const ListingPage = ({ navigate, ctx, route }) => {
  const { PRODUCTS, CATEGORIES } = window.AGSAIL_DATA;
  const initFilter = route.filter || {};
  const [filters, setFilters] = React.useState({
    categories: initFilter.category ? [initFilter.category] : [],
    priceMax: 800,
    inStockOnly: false,
    isNew: !!initFilter.isNew,
    wishlistOnly: !!initFilter.wishlist,
  });
  const [sort, setSort] = React.useState("featured");
  const [layout, setLayout] = React.useState("grid");
  const [sortOpen, setSortOpen] = React.useState(false);

  React.useEffect(() => {
    setFilters(f => ({
      ...f,
      categories: route.filter?.category ? [route.filter.category] : [],
      isNew: !!route.filter?.isNew,
      wishlistOnly: !!route.filter?.wishlist,
    }));
  }, [route.filter]);

  const filtered = React.useMemo(() => {
    let res = PRODUCTS.filter(p => {
      if (filters.categories.length && !filters.categories.includes(p.category)) return false;
      if (filters.inStockOnly && !p.inStock) return false;
      if (filters.isNew && !p.isNew) return false;
      if (filters.wishlistOnly && !ctx.wishlist.includes(p.id)) return false;
      if (p.price > filters.priceMax) return false;
      return true;
    });
    switch (sort) {
      case "price-asc": res.sort((a, b) => a.price - b.price); break;
      case "price-desc": res.sort((a, b) => b.price - a.price); break;
      case "rating": res.sort((a, b) => b.rating - a.rating); break;
      case "newest": res.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      default: res.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }
    return res;
  }, [filters, sort, ctx.wishlist]);

  const toggleCat = (id) => {
    setFilters(f => ({
      ...f,
      categories: f.categories.includes(id) ? f.categories.filter(c => c !== id) : [...f.categories, id]
    }));
  };

  const sortLabel = {
    "featured": "Featured",
    "price-asc": "Price · low to high",
    "price-desc": "Price · high to low",
    "rating": "Top rated",
    "newest": "Newest",
  }[sort];

  const headerTitle = filters.wishlistOnly
    ? "Wishlist"
    : filters.isNew
    ? "New arrivals"
    : filters.categories.length === 1
    ? CATEGORIES.find(c => c.id === filters.categories[0])?.name || "Shop"
    : "All goods";

  return (
    <div className="listing fade-up">
      <div className="container">
        <div className="listing-header">
          <div>
            <div className="crumbs">
              <a href="#" onClick={(e) => { e.preventDefault(); navigate({ page: "home" }); }}>Home</a>
              {" / "}
              <span>Shop</span>
              {filters.categories.length === 1 && <> / <span>{headerTitle}</span></>}
            </div>
            <h1>{headerTitle}.</h1>
            <p style={{ color: "var(--muted)", margin: "12px 0 0", maxWidth: 540, fontSize: 15 }}>
              {filters.wishlistOnly
                ? "Pieces you've saved for later. They'll wait."
                : "A small, considered range. Each piece tested in the climate it was designed for, then mended for as long as you own it."}
            </p>
          </div>
          <div className="listing-tools">
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.14em" }}>
              {filtered.length.toString().padStart(2, "0")} ITEMS
            </span>
            <div className="sort-dd">
              <button className="sort-dd-btn" onClick={() => setSortOpen(o => !o)}>
                Sort · {sortLabel} <Icon name="chevron-down" size={12} />
              </button>
              {sortOpen && (
                <div className="sort-dd-menu">
                  {Object.entries({
                    "featured": "Featured",
                    "newest": "Newest",
                    "price-asc": "Price · low to high",
                    "price-desc": "Price · high to low",
                    "rating": "Top rated",
                  }).map(([k, v]) => (
                    <button key={k} className={sort === k ? "active" : ""} onClick={() => { setSort(k); setSortOpen(false); }}>{v}</button>
                  ))}
                </div>
              )}
            </div>
            <div style={{ display: "flex", border: "1px solid var(--line)" }}>
              <button onClick={() => setLayout("grid")} style={{ padding: "10px 12px", background: layout === "grid" ? "var(--ink)" : "transparent", color: layout === "grid" ? "var(--cream)" : "var(--ink)" }}>
                <Icon name="grid" size={14} />
              </button>
              <button onClick={() => setLayout("list")} style={{ padding: "10px 12px", background: layout === "list" ? "var(--ink)" : "transparent", color: layout === "list" ? "var(--cream)" : "var(--ink)" }}>
                <Icon name="list" size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="listing-grid">
          <aside className="filters">
            <div className="filter-section">
              <h4>Category</h4>
              <ul>
                {CATEGORIES.map(c => (
                  <li key={c.id}>
                    <label>
                      <span><input type="checkbox" checked={filters.categories.includes(c.id)} onChange={() => toggleCat(c.id)} />{c.name}</span>
                      <span className="count">{c.count}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            <div className="filter-section">
              <h4>Price · up to {fmt(filters.priceMax)}</h4>
              <input
                type="range"
                min="50" max="800" step="10"
                value={filters.priceMax}
                onChange={(e) => setFilters(f => ({ ...f, priceMax: +e.target.value }))}
                style={{ width: "100%", accentColor: "var(--green-deep)" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontFamily: "Geist Mono", color: "var(--muted)", marginTop: 4 }}>
                <span>S$50</span><span>S$800+</span>
              </div>
            </div>
            <div className="filter-section">
              <h4>Availability</h4>
              <ul>
                <li><label><span><input type="checkbox" checked={filters.inStockOnly} onChange={(e) => setFilters(f => ({ ...f, inStockOnly: e.target.checked }))} />In stock only</span></label></li>
                <li><label><span><input type="checkbox" checked={filters.isNew} onChange={(e) => setFilters(f => ({ ...f, isNew: e.target.checked }))} />New arrivals</span></label></li>
              </ul>
            </div>
            <div className="filter-section" style={{ borderBottom: "none" }}>
              <button
                className="btn-link"
                style={{ color: "var(--amber)" }}
                onClick={() => setFilters({ categories: [], priceMax: 800, inStockOnly: false, isNew: false, wishlistOnly: false })}
              >
                Clear all filters
              </button>
            </div>
          </aside>

          <div>
            {filtered.length === 0 ? (
              <div style={{ padding: 80, textAlign: "center", border: "1px dashed var(--line)" }}>
                <h3 className="serif" style={{ fontSize: 32, margin: "0 0 12px" }}>Nothing matches.</h3>
                <p style={{ color: "var(--muted)" }}>Try widening your filters.</p>
              </div>
            ) : layout === "grid" ? (
              <div className="products-grid">
                {filtered.map(p => <ProductCard key={p.id} product={p} navigate={navigate} wishlist={ctx.wishlist} toggleWishlist={ctx.toggleWishlist} />)}
              </div>
            ) : (
              <div className="products-list">
                {filtered.map(p => <ProductCard key={p.id} product={p} navigate={navigate} wishlist={ctx.wishlist} toggleWishlist={ctx.toggleWishlist} layout="list" />)}
              </div>
            )}
            {filtered.length > 0 && (
              <div style={{ display: "flex", justifyContent: "center", marginTop: 64, gap: 8 }}>
                <button className="btn btn-outline">Load more →</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

window.ListingPage = ListingPage;
