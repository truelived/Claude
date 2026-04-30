// Homepage — exposes window.HomePage

const HomePage = ({ navigate, ctx }) => {
  const { CATEGORIES, PRODUCTS, FEATURED_HOME } = window.AGSAIL_DATA;
  const featured = PRODUCTS.filter(p => p.isFeatured).slice(0, 3);

  return (
    <div className="fade-up">
      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <div className="overline" style={{ opacity: 0.7 }}>Issue 04 · March 2026</div>
            <div>
              <h1>
                Goods for<br/>
                the <em>long</em><br/>
                way home.
              </h1>
              <div className="hero-cta">
                <button className="btn btn-amber btn-lg" onClick={() => navigate({ page: "products" })}>
                  Shop the new collection <Icon name="arrow-right" size={16} />
                </button>
                <button className="btn btn-outline-cream btn-lg" onClick={() => navigate({ page: "product", id: "p001" })}>
                  Field-tested in Borneo
                </button>
              </div>
            </div>
            <div className="hero-meta">
              <span>Est. Singapore · 2019</span>
              <span>Lifetime repairs</span>
              <span>Bluesign certified</span>
            </div>
          </div>
          <div className="hero-img">
            <img src="https://picsum.photos/seed/agsail-hero04/1600/1400" alt="" />
            <div className="hero-issue">
              Featured<br/>
              The Bukit Timah 2P<br/>
              from S$689
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <div className="trust">
        <div className="container">
          <div className="trust-inner">
            <div className="trust-item"><Icon name="truck" size={16}/> Free SG shipping over S$120</div>
            <div className="trust-item"><Icon name="shield" size={16}/> Lifetime repair guarantee</div>
            <div className="trust-item"><Icon name="leaf" size={16}/> Bluesign-certified materials</div>
            <div className="trust-item"><Icon name="check" size={16}/> 30-day returns</div>
          </div>
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="categories">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="overline" style={{ color: "var(--muted)", marginBottom: 12 }}>01 / Categories</div>
              <h2 className="serif-display">Built for the climate<br/><em style={{ fontStyle: "italic", color: "var(--amber)" }}>we live in.</em></h2>
            </div>
            <button className="btn-link" onClick={() => navigate({ page: "products" })}>All collections →</button>
          </div>
          <div className="categories-grid">
            {CATEGORIES.map((c, i) => (
              <a key={c.id} href="#" className="cat-card" onClick={(e) => { e.preventDefault(); navigate({ page: "products", filter: { category: c.id } }); }}>
                <img src={c.image} alt={c.name} loading="lazy" />
                <div className="cat-card-overlay">
                  <div className="num">0{i + 1} · {c.count} items</div>
                  <div className="name">{c.name}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="featured">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="overline" style={{ color: "var(--muted)", marginBottom: 12 }}>02 / Featured</div>
              <h2 className="serif-display">This season's <em style={{ fontStyle: "italic", color: "var(--amber)" }}>essentials.</em></h2>
            </div>
            <button className="btn-link" onClick={() => navigate({ page: "products" })}>Shop all →</button>
          </div>
          <div className="featured-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} navigate={navigate} wishlist={ctx.wishlist} toggleWishlist={ctx.toggleWishlist} />)}
          </div>
        </div>
      </section>

      {/* EDITORIAL */}
      <section className="editorial">
        <div className="editorial-inner">
          <div className="editorial-img">
            <img src="https://picsum.photos/seed/agsail-edit-bukit/1400/1600" alt="" />
          </div>
          <div className="editorial-body">
            <div className="overline" style={{ color: "var(--amber-soft)" }}>Field Note · 03</div>
            <h2>Three nights in <em>Bukit Timah,</em> dry to the last morning.</h2>
            <p>We took the new 2P prototype to the rainforest behind the office. 67mm of rain in 36 hours. The fly drained, the floor stayed bone-dry, and we slept through three squalls. Read the full test.</p>
            <div style={{ display: "flex", gap: 12 }}>
              <button className="btn btn-amber" onClick={() => navigate({ page: "product", id: "p001" })}>Shop the tent</button>
              <button className="btn btn-outline-cream">Read journal</button>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values">
        <div className="container">
          <div className="overline" style={{ color: "var(--muted)", marginBottom: 32 }}>03 / Made to mend</div>
          <div className="values-grid">
            <div className="value-item">
              <div className="num">01</div>
              <h3>Designed in Singapore.</h3>
              <p>For tropical heat, monsoon rain, and the in-between weather most outdoor brands ignore. Every product is field-tested within 200km of our studio.</p>
            </div>
            <div className="value-item">
              <div className="num">02</div>
              <h3>Made in small batches.</h3>
              <p>By workshops in Johor, Vietnam, Portugal, and Japan — chosen for their craft, not their margin. We meet our makers in person, twice a year.</p>
            </div>
            <div className="value-item">
              <div className="num">03</div>
              <h3>Repaired forever.</h3>
              <p>Drop your gear at the Carpenter Street studio or post it in. We'll patch, re-stitch, or replace — no questions, no fee, for as long as we exist.</p>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="journal">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="overline" style={{ color: "var(--muted)", marginBottom: 12 }}>04 / Field Journal</div>
              <h2 className="serif-display">Stories from <em style={{ fontStyle: "italic", color: "var(--amber)" }}>the route.</em></h2>
            </div>
            <button className="btn-link">All entries →</button>
          </div>
          <div className="journal-grid">
            {[
              { tag: "Gear · 8 min", title: "How we built a 1.4kg tent that survives Singapore rain", img: "agsail-j1", excerpt: "Three years of prototypes, twelve fabric trials, and one weekend at Bukit Timah Hill that broke everything." },
              { tag: "Travel · 12 min", title: "A week on the Annapurna Circuit, in three layers", img: "agsail-j2", excerpt: "What our hardshell, midlayer, and merino crew actually felt like across 5,400m of altitude swing." },
              { tag: "Studio · 4 min", title: "Why we sand-cast hooks in Vietnam", img: "agsail-j3", excerpt: "A short visit to the Hoi An workshop where every piece spends 40 minutes in someone's hands." },
            ].map((j, i) => (
              <a key={i} href="#" className="journal-card" onClick={(e) => e.preventDefault()}>
                <div className="journal-card-img"><img src={`https://picsum.photos/seed/${j.img}/1200/900`} alt="" /></div>
                <div className="meta">{j.tag}</div>
                <h3>{j.title}</h3>
                <p>{j.excerpt}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

window.HomePage = HomePage;
