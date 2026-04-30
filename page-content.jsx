// Hub pages — Journal, Guides, Recipes, Reviews — and full article/guide/recipe pages

const HubBreadcrumb = ({ navigate, current }) => (
  <div className="hub-breadcrumb">
    <div className="container">
      <a onClick={(e) => { e.preventDefault(); navigate({ page: "home" }); }} href="#">Home</a>
      <span className="sep">/</span>
      <span>{current}</span>
    </div>
  </div>
);

// ============ JOURNAL HUB ============
const JournalHub = ({ navigate }) => {
  const { JOURNAL } = window.AGSAIL_CONTENT;
  const [tag, setTag] = React.useState("All");
  const allTags = ["All", ...new Set(JOURNAL.flatMap(j => j.tags || []))];
  const filtered = tag === "All" ? JOURNAL : JOURNAL.filter(j => (j.tags || []).includes(tag));
  return (
    <div>
      <HubBreadcrumb navigate={navigate} current="Journal" />
      <section className="hub-hero">
        <div className="container hub-hero-grid">
          <div>
            <div style={{ fontFamily: "Geist Mono, monospace", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted)" }}>The ag&sail journal · Issue Nº 04</div>
            <Reveal><h1>Stories from <em>the field.</em></h1></Reveal>
          </div>
          <Reveal><div className="lede">Long-form trip reports, brand stories, and the occasional argument about whether a tarp counts as a tent. Updated when we have something worth saying.</div></Reveal>
        </div>
      </section>
      <div className="container">
        <div className="hub-filter-row">
          <span className="label">Filter</span>
          {allTags.map(t => (
            <button key={t} className={`hub-chip ${tag === t ? "active" : ""}`} onClick={() => setTag(t)}>{t}</button>
          ))}
        </div>
      </div>
      <section className="v3-hub-section">
        <div className="container">
          <div className="v3-editorial-grid">
            {filtered.map((a, i) => (
              <Reveal key={a.id} delay={(i%3)*100} className={`v3-card ${i === 0 ? "large span-8" : "span-4"}`} as="a" onClick={() => navigate({ page: "article", id: a.id })}>
                <div className="v3-card-img" style={i === 0 ? { aspectRatio: "16/10" } : {}}>
                  <img src={a.cover} alt="" />
                </div>
                <div className="v3-card-kicker">{a.kicker} <span className="dot"></span> {a.readTime}</div>
                <h3>{a.title}</h3>
                <p className="excerpt">{a.deck}</p>
                <div className="meta" style={{ marginTop: 12 }}><span>By {a.author}</span><span>{a.date}</span></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ============ GUIDES HUB ============
const GuidesHub = ({ navigate }) => {
  const { GUIDES } = window.AGSAIL_CONTENT;
  const [diff, setDiff] = React.useState("All");
  const filtered = diff === "All" ? GUIDES : GUIDES.filter(g => g.difficulty === diff);
  return (
    <div>
      <HubBreadcrumb navigate={navigate} current="Field guides" />
      <section className="hub-hero">
        <div className="container hub-hero-grid">
          <div>
            <div style={{ fontFamily: "Geist Mono, monospace", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted)" }}>How-to · Skills · Knowledge</div>
            <Reveal><h1>Field <em>guides.</em></h1></Reveal>
          </div>
          <Reveal><div className="lede">Things we've learned the hard way. Each guide is written by the person who actually does it, and read by someone who's never done it before.</div></Reveal>
        </div>
      </section>
      <div className="container">
        <div className="hub-filter-row">
          <span className="label">Difficulty</span>
          {["All", "Beginner", "Intermediate"].map(t => (
            <button key={t} className={`hub-chip ${diff === t ? "active" : ""}`} onClick={() => setDiff(t)}>{t}</button>
          ))}
        </div>
      </div>
      <section className="v3-hub-section">
        <div className="container">
          {filtered.map((g, i) => (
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
      </section>
    </div>
  );
};

// ============ RECIPES HUB ============
const RecipesHub = ({ navigate }) => {
  const { RECIPES } = window.AGSAIL_CONTENT;
  const [diff, setDiff] = React.useState("All");
  const filtered = diff === "All" ? RECIPES : RECIPES.filter(r => r.difficulty === diff);
  return (
    <div>
      <HubBreadcrumb navigate={navigate} current="Field recipes" />
      <section className="hub-hero" style={{ background: "var(--paper)" }}>
        <div className="container hub-hero-grid">
          <div>
            <div style={{ fontFamily: "Geist Mono, monospace", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted)" }}>One pot · One burner · No fuss</div>
            <Reveal><h1>Field <em>recipes.</em></h1></Reveal>
          </div>
          <Reveal><div className="lede">Cooking outdoors should be the best meal of your day. Each recipe is paired with a piece of our cookware, but you can make any of them on whatever you've got.</div></Reveal>
        </div>
      </section>
      <div className="container">
        <div className="hub-filter-row">
          <span className="label">Difficulty</span>
          {["All", "Easy", "Medium"].map(t => (
            <button key={t} className={`hub-chip ${diff === t ? "active" : ""}`} onClick={() => setDiff(t)}>{t}</button>
          ))}
        </div>
      </div>
      <section className="v3-hub-section">
        <div className="container">
          <div className="v3-editorial-grid" style={{ gap: "48px 24px" }}>
            {filtered.map((r, i) => (
              <Reveal key={r.id} delay={(i%4)*80} className="v3-card recipe-card span-3" as="a" onClick={() => navigate({ page: "recipe", id: r.id })}>
                <div className="v3-card-img"><img src={r.cover} alt="" /><div className="badge-time"><div className="num">{r.cookTime}</div><div className="lbl">min</div></div></div>
                <div className="v3-card-kicker">{r.kicker.split('·')[0].trim()}</div>
                <h3 style={{ fontSize: 22 }}>{r.title}</h3>
                <div className="meta"><span>Serves {r.serves}</span><span>{r.difficulty}</span></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ============ REVIEWS HUB ============
const ReviewsHub = ({ navigate }) => {
  const { REVIEWS } = window.AGSAIL_CONTENT;
  const [stars, setStars] = React.useState(0);
  const filtered = stars === 0 ? REVIEWS : REVIEWS.filter(r => r.stars === stars);
  const avg = (REVIEWS.reduce((a,r) => a + r.stars, 0) / REVIEWS.length).toFixed(1);
  return (
    <div>
      <HubBreadcrumb navigate={navigate} current="Reviews" />
      <section className="hub-hero">
        <div className="container hub-hero-grid">
          <div>
            <div style={{ fontFamily: "Geist Mono, monospace", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted)" }}>3,200+ verified reviews · Average <CountUp to={4.8} decimals={1} />★</div>
            <Reveal><h1>What you've <em>told us.</em></h1></Reveal>
          </div>
          <Reveal><div className="lede">Every review here is from a real customer. We don't curate, we don't filter the negatives. We just listen.</div></Reveal>
        </div>
      </section>
      <div className="container">
        <div className="hub-filter-row">
          <span className="label">Filter by rating</span>
          {[0, 5, 4, 3].map(s => (
            <button key={s} className={`hub-chip ${stars === s ? "active" : ""}`} onClick={() => setStars(s)}>{s === 0 ? "All" : `${s}★`}</button>
          ))}
        </div>
      </div>
      <section className="v3-hub-section" style={{ background: "var(--paper)" }}>
        <div className="container">
          <div className="review-wall-grid">
            {filtered.map((r, i) => (
              <Reveal key={r.id} delay={(i%3) * 80}>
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
    </div>
  );
};

// ============ ARTICLE PAGE ============
const ArticleBlock = ({ block }) => {
  if (block.type === "p") return <p className={block.lead ? "lead" : ""} dangerouslySetInnerHTML={{ __html: block.text }} />;
  if (block.type === "h2") return <h2 dangerouslySetInnerHTML={{ __html: block.text }} />;
  if (block.type === "fig") return <figure><img src={block.src} alt="" /><figcaption>{block.caption}</figcaption></figure>;
  if (block.type === "quote") return <div className="pull-quote">"{block.text}"</div>;
  if (block.type === "tip") return <div className="tip-box"><div className="label">{block.label}</div>{block.text}</div>;
  return null;
};

const ArticlePage = ({ navigate, route }) => {
  const { JOURNAL } = window.AGSAIL_CONTENT;
  const article = JOURNAL.find(a => a.id === route.id) || JOURNAL[0];
  const more = JOURNAL.filter(a => a.id !== article.id).slice(0, 3);
  return (
    <div>
      <HubBreadcrumb navigate={navigate} current={article.title} />
      <section className="article-hero">
        <div className="container article-hero-content">
          <Reveal><div className="kicker">{article.kicker}</div></Reveal>
          <h1><SplitText text={article.title} stagger={40} y={40} /></h1>
          <Reveal delay={300}><div className="deck">{article.deck}</div></Reveal>
          <Reveal delay={500}><div className="article-hero-meta">
            <span>By {article.author}</span><span>{article.date}</span><span>{article.readTime}</span>
          </div></Reveal>
        </div>
      </section>
      <Reveal><div className="article-cover"><img src={article.cover} alt="" /></div></Reveal>
      <article className="article-body">
        {(article.body || []).map((b, i) => <Reveal key={i}><ArticleBlock block={b} /></Reveal>)}
      </article>
      <section className="v3-hub-section" style={{ background: "var(--paper)" }}>
        <div className="container">
          <div className="v3-hub-head">
            <div><div className="num">Continue reading</div><h2 style={{ fontSize: 48 }}>More from the journal</h2></div>
            <button className="btn-link" onClick={() => navigate({ page: "journal" })}>All stories →</button>
          </div>
          <div className="v3-editorial-grid">
            {more.map((a, i) => (
              <Reveal key={a.id} delay={i*80} className="v3-card span-4" as="a" onClick={() => navigate({ page: "article", id: a.id })}>
                <div className="v3-card-img"><img src={a.cover} alt="" /></div>
                <div className="v3-card-kicker">{a.kicker}</div>
                <h3>{a.title}</h3>
                <div className="meta" style={{ marginTop: 12 }}><span>{a.author}</span><span>{a.readTime}</span></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ============ GUIDE PAGE ============
const GuidePage = ({ navigate, route }) => {
  const { GUIDES } = window.AGSAIL_CONTENT;
  const guide = GUIDES.find(g => g.id === route.id) || GUIDES[0];
  return (
    <div>
      <HubBreadcrumb navigate={navigate} current={guide.title} />
      <section className="article-hero">
        <div className="container article-hero-content">
          <Reveal><div className="kicker">{guide.kicker}</div></Reveal>
          <h1><SplitText text={guide.title} stagger={40} y={40} /></h1>
          <Reveal delay={300}><div className="deck">{guide.deck}</div></Reveal>
          <Reveal delay={500}><div className="article-hero-meta">
            <span>{guide.difficulty}</span><span>{guide.chapters} chapters</span><span>{guide.readTime}</span>
          </div></Reveal>
        </div>
      </section>
      <Reveal><div className="article-cover"><img src={guide.cover} alt="" /></div></Reveal>
      {guide.toc && (
        <Reveal>
          <div style={{ padding: "64px 24px 0" }}>
            <div className="guide-toc">
              <h4>Contents</h4>
              <ol>
                {guide.toc.map((t, i) => <li key={i}>{t}<span className="pg"></span><span style={{ fontFamily: "Geist Mono, monospace", fontSize: 11, color: "var(--muted)" }}>0{i+1}</span></li>)}
              </ol>
            </div>
          </div>
        </Reveal>
      )}
      <article className="article-body">
        {(guide.body || []).map((b, i) => <Reveal key={i}><ArticleBlock block={b} /></Reveal>)}
      </article>
    </div>
  );
};

// ============ RECIPE PAGE ============
const RecipePage = ({ navigate, route }) => {
  const { RECIPES } = window.AGSAIL_CONTENT;
  const r = RECIPES.find(x => x.id === route.id) || RECIPES[0];
  return (
    <div>
      <HubBreadcrumb navigate={navigate} current={r.title} />
      <section className="article-hero">
        <div className="container article-hero-content">
          <Reveal><div className="kicker">{r.kicker}</div></Reveal>
          <h1><SplitText text={r.title} stagger={40} y={40} /></h1>
          <Reveal delay={300}><div className="deck">{r.deck}</div></Reveal>
          <Reveal delay={500}><div className="article-hero-meta">
            <span>{r.cookTime} min</span><span>Serves {r.serves}</span><span>{r.difficulty}</span><span>Pairs with {r.pairs}</span>
          </div></Reveal>
        </div>
      </section>
      <Reveal><div className="article-cover" style={{ aspectRatio: "16/9" }}><img src={r.cover} alt="" /></div></Reveal>
      <article className="article-body">
        {(r.body || []).map((b, i) => <Reveal key={i}><ArticleBlock block={b} /></Reveal>)}
      </article>
      {r.ingredients && (
        <Reveal>
          <div className="recipe-side-by-side">
            <div className="recipe-ingredients">
              <h3>Ingredients</h3>
              <ul>
                {r.ingredients.map((ing, i) => <li key={i}><span>{ing.name}</span><span className="qty">{ing.qty}</span></li>)}
              </ul>
            </div>
            <div className="recipe-steps">
              <h3>Method · {r.steps.length} steps</h3>
              {r.steps.map((s, i) => (
                <div key={i} className="recipe-step">
                  <div className="step-num">{String(i+1).padStart(2, "0")}</div>
                  <div>
                    <h4>{s.title}</h4>
                    <p>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      )}
    </div>
  );
};

Object.assign(window, { JournalHub, GuidesHub, RecipesHub, ReviewsHub, ArticlePage, GuidePage, RecipePage });
