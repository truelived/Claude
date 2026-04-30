// Homepage v3 — cinematic editorial with full motion + content modules
const HomePageV3 = ({ navigate, ctx }) => {
  const { CATEGORIES, PRODUCTS } = window.AGSAIL_DATA;
  const { JOURNAL, GUIDES, RECIPES, REVIEWS } = window.AGSAIL_CONTENT;
  const featured = PRODUCTS.filter(p => p.isFeatured).slice(0, 4);

  return (
    <div>
      {/* HERO V3 */}
      <section className="v3-hero">
        <Parallax speed={0.2} className="v3-hero-bg">
          <div style={{ position: "absolute", inset: 0 }}>
            <div className="v3-hero-photo"></div>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 80% at 30% 30%, rgba(234,108,26,0.18) 0%, transparent 60%), radial-gradient(80% 60% at 80% 80%, rgba(74,93,58,0.5) 0%, transparent 70%), linear-gradient(180deg, #0e1d15 0%, #18302a 50%, #0c1a14 100%)" }}></div>
          </div>
        </Parallax>
        <div className="v3-hero-grid"></div>
        <div className="container v3-hero-content">
          <Reveal className="v3-hero-meta">
            <div>AGSAIL™ · est. 2014</div>
            <div className="ctr" style={{ color: "var(--teal)", letterSpacing: "0.14em" }}>Live · Explore · Passion</div>
            <div>Singapore · 1.3°N</div>
          </Reveal>
          <h1>
            <SplitText text="Move further," stagger={60} y={56} />
            <span className="alt-line"><SplitText text="feel " stagger={60} baseDelay={400} y={56} /><em><SplitText text="lighter." stagger={60} baseDelay={500} y={56}/></em></span>
          </h1>
          <Reveal delay={1100} className="v3-hero-foot">
            <div className="lead">An outdoor goods house designed in Singapore, made in small batches, repaired forever.</div>
            <div className="ctas">
              <Magnetic strength={0.2}>
                <button className="btn btn-amber btn-lg" onClick={() => navigate({ page: "products" })}>
                  Shop the collection <Icon name="arrow-right" size={16} />
                </button>
              </Magnetic>
              <Magnetic strength={0.2}>
                <button className="btn btn-outline-cream" onClick={() => navigate({ page: "journal" })}>
                  Read the journal <Icon name="arrow-right" size={14} />
                </button>
              </Magnetic>
            </div>
            <div className="meta-data">
              N 1°20' / E 103°48'<br/>
              Lat. tropical · Mon. APR<br/>
              28°C · 84% RH
            </div>
          </Reveal>
        </div>
        <div className="v3-hero-marquee">
          <Marquee speed={20}>
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                <span>Bukit Timah 2P</span><span className="dot"></span>
                <span>Pulau Ubin Hardshell</span><span className="dot"></span>
                <span>Field Stove No. 2</span><span className="dot"></span>
                <span>Coastal Merino</span><span className="dot"></span>
                <span>Switchback 38</span><span className="dot"></span>
              </React.Fragment>
            ))}
          </Marquee>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="v3-manifesto">
        <div className="container v3-manifesto-grid">
          <Reveal>
            <div className="label">Nº 01 — Manifesto</div>
          </Reveal>
          <div>
            <Reveal>
              <h2>We make outdoor goods for people who actually <em>go outdoors.</em></h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="dropcap">Eleven years, four workshops, one principle. Every piece we sell has been tested for at least one full season in the conditions it was designed for. The Bukit Timah 2P pitched in fourteen storms before it shipped. The Coastal Merino crew was worn for ninety consecutive days, three different climates, by three different people, before we approved the pattern.</p>
            </Reveal>
            <Reveal delay={250}>
              <p>This is slow. It is the only way we know how to do it. The result is gear we'd buy ourselves — and have, repeatedly, for our own trips into the rainforests, oceans, and mountains that ring our home in Singapore.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STATS with parallax word */}
      <section className="v3-stats">
        <div className="container">
          <Reveal>
            <div className="label" style={{ fontFamily: "Geist Mono, monospace", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.7, marginBottom: 56 }}>Nº 02 — By the numbers</div>
          </Reveal>
          <div className="v3-stats-grid">
            <Reveal className="v3-stat">
              <span className="num"><CountUp to={12} suffix="" />K<em>+</em></span>
              <div className="label">Pieces shipped</div>
              <div className="desc">to 47 countries since 2014</div>
            </Reveal>
            <Reveal delay={120} className="v3-stat">
              <span className="num"><CountUp to={4.8} decimals={1} /><em>★</em></span>
              <div className="label">Average rating</div>
              <div className="desc">across 3,200+ verified reviews</div>
            </Reveal>
            <Reveal delay={240} className="v3-stat">
              <span className="num"><CountUp to={68} suffix="%" /></span>
              <div className="label">Recycled materials</div>
              <div className="desc">by weight, season-on-season</div>
            </Reveal>
            <Reveal delay={360} className="v3-stat">
              <span className="num">∞</span>
              <div className="label">Lifetime repairs</div>
              <div className="desc">we'll mend it forever</div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* HERO PIECES (cinematic asymmetric) */}
      <section className="v3-cinema">
        <div className="container">
          <div className="v3-hub-head" style={{ borderColor: "rgba(245,240,232,0.2)" }}>
            <div>
              <div className="num" style={{ color: "var(--amber-soft)" }}>Nº 03 — The collection</div>
              <Reveal><h2 style={{ color: "var(--cream)" }}>Built for the <em>route ahead.</em></h2></Reveal>
            </div>
            <Reveal><div className="lede" style={{ color: "rgba(245,240,232,0.7)" }}>Four pieces we're proudest of this season. Field-tested within two hundred kilometres of our studio.</div></Reveal>
          </div>
          <div className="v3-cinema-grid">
            {featured.slice(0,3).map((p, i) => (
              <Reveal key={p.id} delay={i * 150} className={`v3-cinema-card ${i === 1 ? "tall" : ""}`} as="a" onClick={() => navigate({ page: "product", id: p.id })}>
                <img src={p.images[0]} alt={p.name} />
                <div className="cap">
                  <div className="num">Nº {String(i+1).padStart(2, "0")} · {p.categoryName}</div>
                  <h3>{p.name}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="v3-hub-section">
        <div className="container">
          <div className="v3-hub-head">
            <div>
              <div className="num">Nº 04 — Journal</div>
              <Reveal><h2>Stories from <em>the field.</em></h2></Reveal>
            </div>
            <Reveal><button className="btn-link" onClick={() => navigate({ page: "journal" })}>All stories →</button></Reveal>
          </div>
          <div className="v3-editorial-grid">
            <Reveal className="v3-card large span-8" as="a" onClick={() => navigate({ page: "article", id: JOURNAL[0].id })}>
              <div className="v3-card-img" style={{ aspectRatio: "16/10" }}>
                <img src={JOURNAL[0].cover} alt="" />
              </div>
              <div className="v3-card-kicker">{JOURNAL[0].kicker} <span className="dot"></span> {JOURNAL[0].readTime}</div>
              <h3>{JOURNAL[0].title}</h3>
              <p className="excerpt">{JOURNAL[0].deck}</p>
              <div className="meta" style={{ marginTop: 12 }}><span>By {JOURNAL[0].author}</span><span>{JOURNAL[0].date}</span></div>
            </Reveal>
            {JOURNAL.slice(1, 3).map((a, i) => (
              <Reveal key={a.id} delay={i*100} className="v3-card span-4" as="a" onClick={() => navigate({ page: "article", id: a.id })}>
                <div className="v3-card-img"><img src={a.cover} alt="" /></div>
                <div className="v3-card-kicker">{a.kicker}</div>
                <h3>{a.title}</h3>
                <div className="meta" style={{ marginTop: 12 }}><span>{a.author}</span><span>{a.readTime}</span></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SPOTLIGHT QUOTE */}
      <section className="spotlight">
        <div className="container">
          <Reveal>
            <div className="spotlight-quote">"A good tent is a small territory you <em>can defend.</em> By day two, ours felt like a country."</div>
            <div className="spotlight-attribution">— Maya Tan, three nights in Sarawak · journal Nº 04</div>
          </Reveal>
        </div>
      </section>

      {/* GUIDES */}
      <section className="v3-hub-section dark">
        <div className="container">
          <div className="v3-hub-head" style={{ borderColor: "rgba(245,240,232,0.2)" }}>
            <div>
              <div className="num">Nº 05 — Field guides</div>
              <Reveal><h2 style={{ color: "var(--cream)" }}>Things we've <em>learned the hard way.</em></h2></Reveal>
            </div>
            <Reveal><button className="btn-link" style={{ color: "var(--cream)" }} onClick={() => navigate({ page: "guides" })}>All guides →</button></Reveal>
          </div>
          <div>
            {GUIDES.slice(0,4).map((g, i) => (
              <Reveal key={g.id} delay={i*80}>
                <div className="guide-card" onClick={() => navigate({ page: "guide", id: g.id })}>
                  <div className="guide-card-num">{String(i+1).padStart(2, "0")}</div>
                  <div className="guide-card-body">
                    <div className="meta-row">
                      <span>{g.kicker}</span><span>·</span><span>{g.difficulty}</span><span>·</span><span>{g.chapters} chapters</span>
                    </div>
                    <h3>{g.title}</h3>
                    <p className="excerpt">{g.deck}</p>
                  </div>
                  <div className="guide-card-arrow">→</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RECIPES */}
      <section className="v3-hub-section">
        <div className="container">
          <div className="v3-hub-head">
            <div>
              <div className="num">Nº 06 — Field recipes</div>
              <Reveal><h2>Cook well, <em>anywhere.</em></h2></Reveal>
            </div>
            <Reveal><button className="btn-link" onClick={() => navigate({ page: "recipes" })}>All recipes →</button></Reveal>
          </div>
          <div className="v3-editorial-grid">
            {RECIPES.slice(0, 4).map((r, i) => (
              <Reveal key={r.id} delay={i*100} className="v3-card recipe-card span-3" as="a" onClick={() => navigate({ page: "recipe", id: r.id })}>
                <div className="v3-card-img">
                  <img src={r.cover} alt="" />
                  <div className="badge-time">
                    <div className="num">{r.cookTime}</div>
                    <div className="lbl">min</div>
                  </div>
                </div>
                <div className="v3-card-kicker">{r.kicker.split('·')[0].trim()}</div>
                <h3 style={{ fontSize: 22 }}>{r.title}</h3>
                <div className="meta"><span>Serves {r.serves}</span><span>{r.difficulty}</span></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS WALL */}
      <section className="v3-hub-section" style={{ background: "var(--paper)" }}>
        <div className="container">
          <div className="v3-hub-head">
            <div>
              <div className="num">Nº 07 — From our customers</div>
              <Reveal><h2>What you've <em>told us.</em></h2></Reveal>
            </div>
            <Reveal><button className="btn-link" onClick={() => navigate({ page: "reviews" })}>All reviews →</button></Reveal>
          </div>
          <div className="review-wall-grid">
            {REVIEWS.slice(0, 9).map((r, i) => (
              <Reveal key={r.id} delay={(i%3) * 100}>
                <div className={`review-card ${r.photo ? "has-photo" : ""}`}>
                  {r.photo && <div className="review-card-photo"><img src={`https://picsum.photos/seed/agsail-${r.photo}/800/600`} alt="" /></div>}
                  <div className="review-card-body">
                    <div className="stars">{"★".repeat(r.stars)}{"☆".repeat(5-r.stars)}</div>
                    <blockquote>"{r.text}"</blockquote>
                    <div className="author">
                      <img src={`https://picsum.photos/seed/agsail-${r.avatar}/100/100`} alt="" />
                      <div>
                        <div className="name">{r.author}</div>
                        <div className="role">{r.role}</div>
                      </div>
                    </div>
                  </div>
                  <div className="product-tag">{r.product}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER V3 */}
      <section className="v3-newsletter">
        <div className="container">
          <Reveal>
            <h2>Letters from <em>the trail.</em></h2>
            <p>Every other Sunday — one field report, one recipe, one piece of gear we're testing. No marketing. No discount codes.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed (placeholder)'); }}>
              <input type="email" placeholder="your@email.com" />
              <button type="submit">Subscribe →</button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

window.HomePageV3 = HomePageV3;
