// Cart + Checkout pages — exposes window.CartPage, window.CheckoutPage

const CartPage = ({ navigate, ctx }) => {
  const items = ctx.cart;
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 120 || subtotal === 0 ? 0 : 8;
  const total = subtotal + shipping;
  const [promo, setPromo] = React.useState("");

  if (items.length === 0) {
    return (
      <div className="cart-page fade-up">
        <div className="container">
          <div className="cart-empty">
            <div className="overline" style={{ color: "var(--muted)", marginBottom: 16 }}>Your bag</div>
            <h2 className="serif-display">Nothing in the bag <em style={{ fontStyle: "italic", color: "var(--amber)" }}>yet.</em></h2>
            <p style={{ color: "var(--muted)", marginBottom: 32 }}>A small, considered range awaits.</p>
            <button className="btn btn-amber btn-lg" onClick={() => navigate({ page: "products" })}>
              Shop the collection <Icon name="arrow-right" size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page fade-up">
      <div className="container">
        <div className="crumbs" style={{ marginBottom: 12 }}>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate({ page: "home" }); }}>Home</a> / <span>Bag</span>
        </div>
        <h1 className="serif-display" style={{ fontSize: "clamp(48px, 6vw, 88px)", margin: "0 0 48px", letterSpacing: "-0.03em" }}>
          Your bag <span style={{ color: "var(--muted)", fontStyle: "italic" }}>· {items.length} {items.length === 1 ? "item" : "items"}</span>
        </h1>

        <div className="cart-grid">
          <div>
            <div style={{ borderTop: "1px solid var(--line)" }}>
              {items.map((item) => (
                <div key={item.lineId} className="cart-line">
                  <a href="#" className="cart-line-img" onClick={(e) => { e.preventDefault(); navigate({ page: "product", id: item.id }); }}>
                    <img src={item.image} alt={item.name} />
                  </a>
                  <div className="cart-line-body">
                    <div>
                      <div className="overline" style={{ color: "var(--muted)" }}>{item.categoryName}</div>
                      <h3>{item.name}</h3>
                    </div>
                    {Object.keys(item.variants || {}).length > 0 && (
                      <div className="variant">
                        {Object.entries(item.variants).map(([k, v]) => `${k}: ${v}`).join(" · ")}
                      </div>
                    )}
                    <div className="actions">
                      <div className="qty-stepper">
                        <button onClick={() => ctx.updateQty(item.lineId, item.qty - 1)}><Icon name="minus" size={12} /></button>
                        <input value={item.qty} onChange={(e) => ctx.updateQty(item.lineId, Math.max(1, +e.target.value || 1))} />
                        <button onClick={() => ctx.updateQty(item.lineId, item.qty + 1)}><Icon name="plus" size={12} /></button>
                      </div>
                      <button onClick={() => ctx.removeFromCart(item.lineId)} style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 13, color: "var(--muted)" }}>
                        <Icon name="trash" size={14} /> Remove
                      </button>
                    </div>
                  </div>
                  <div className="cart-line-price">
                    <div className="total">{fmt(item.price * item.qty)}</div>
                    {item.qty > 1 && <div className="each">{fmt(item.price)} each</div>}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 32, padding: 24, background: "var(--cream-warm)", display: "flex", gap: 16, alignItems: "center" }}>
              <Icon name="shield" size={20} />
              <div style={{ flex: 1, fontSize: 14 }}>
                <strong className="serif" style={{ fontSize: 16 }}>Lifetime repair guarantee</strong>
                <div style={{ color: "var(--muted)", marginTop: 2 }}>Every piece in your bag is mended by us, forever, at no charge.</div>
              </div>
            </div>
          </div>

          <aside className="summary">
            <h2>Summary</h2>
            <div className="summary-row"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? "Free" : fmt(shipping)}</span></div>
            <div className="summary-row"><span>GST · included</span><span>{fmt(Math.round(subtotal * 0.09))}</span></div>
            {subtotal < 120 && (
              <div style={{ fontSize: 12, color: "var(--amber)", padding: "4px 0", fontFamily: "Geist Mono" }}>
                Add {fmt(120 - subtotal)} for free shipping →
              </div>
            )}
            <div className="summary-row total"><span>Total</span><span>{fmt(total)}</span></div>

            <div style={{ display: "flex", gap: 0, marginTop: 20, marginBottom: 20 }}>
              <input
                placeholder="Promo code"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                style={{ flex: 1, padding: 12, border: "1px solid var(--line)", background: "transparent", fontSize: 13 }}
              />
              <button className="btn btn-outline" style={{ padding: "12px 16px", fontSize: 13 }}>Apply</button>
            </div>

            <button className="btn btn-amber btn-block btn-lg" onClick={() => navigate({ page: "checkout" })}>
              Checkout — {fmt(total)} <Icon name="arrow-right" size={16} />
            </button>
            <button className="btn-link" style={{ display: "block", textAlign: "center", margin: "20px auto 0" }} onClick={() => navigate({ page: "products" })}>
              Continue shopping
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
};

// =================== CHECKOUT ===================
const CheckoutPage = ({ navigate, ctx }) => {
  const [step, setStep] = React.useState(1); // 1 contact, 2 shipping, 3 payment, 4 confirm
  const [form, setForm] = React.useState({
    email: "", phone: "",
    firstName: "", lastName: "", address: "", unit: "", postcode: "", city: "Singapore",
    cardName: "", cardNumber: "", cardExp: "", cardCvc: "",
    payment: "card",
  });
  const [errors, setErrors] = React.useState({});

  const items = ctx.cart;
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 120 || subtotal === 0 ? 0 : 8;
  const total = subtotal + shipping;

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = (s) => {
    const e = {};
    if (s === 1) {
      if (!form.email.includes("@")) e.email = "Enter a valid email";
      if (form.phone.replace(/\D/g, "").length < 8) e.phone = "Enter a valid phone";
    }
    if (s === 2) {
      if (!form.firstName) e.firstName = "Required";
      if (!form.lastName) e.lastName = "Required";
      if (!form.address) e.address = "Required";
      if (form.postcode.replace(/\D/g, "").length !== 6) e.postcode = "6 digits";
    }
    if (s === 3 && form.payment === "card") {
      if (!form.cardName) e.cardName = "Required";
      if (form.cardNumber.replace(/\D/g, "").length < 14) e.cardNumber = "Invalid";
      if (!/^\d\d\s?\/\s?\d\d$/.test(form.cardExp)) e.cardExp = "MM/YY";
      if (form.cardCvc.replace(/\D/g, "").length < 3) e.cardCvc = "3–4 digits";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validate(step)) setStep(s => s + 1);
  };

  if (items.length === 0 && step < 4) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="cart-empty">
            <h2 className="serif-display">Your bag is <em style={{ fontStyle: "italic", color: "var(--amber)" }}>empty.</em></h2>
            <button className="btn btn-amber btn-lg" onClick={() => navigate({ page: "products" })}>Shop now <Icon name="arrow-right" size={16} /></button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="checkout-page fade-up">
        <div className="container">
          <div className="confirm-page">
            <div className="check"><Icon name="check" size={32} stroke={2.5} /></div>
            <div className="overline" style={{ color: "var(--muted)", marginBottom: 12 }}>Order #AS-{(Math.floor(Math.random() * 90000) + 10000)}</div>
            <h1>Thank you, {form.firstName || "friend"}.</h1>
            <p style={{ fontSize: 18, color: "var(--muted)", margin: "0 auto 32px", maxWidth: 540, lineHeight: 1.55 }}>
              Your order is confirmed. We've sent a receipt to <strong style={{ color: "var(--ink)" }}>{form.email}</strong>. Expect delivery in 1–2 business days.
            </p>
            <div style={{ background: "var(--cream-warm)", padding: 32, maxWidth: 480, margin: "0 auto 32px", textAlign: "left" }}>
              <h3 className="serif" style={{ margin: "0 0 16px", fontSize: 22 }}>What happens next</h3>
              <ol style={{ paddingLeft: 20, margin: 0, lineHeight: 1.8, color: "var(--muted)" }}>
                <li>You'll get a dispatch note tomorrow morning.</li>
                <li>Your order is packed by the team in Carpenter Street.</li>
                <li>We register every piece for lifetime repairs automatically.</li>
              </ol>
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button className="btn btn-primary" onClick={() => { ctx.clearCart(); navigate({ page: "home" }); }}>Back to home</button>
              <button className="btn btn-outline" onClick={() => { ctx.clearCart(); navigate({ page: "products" }); }}>Keep browsing</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page fade-up">
      <div className="container">
        <div className="crumbs" style={{ marginBottom: 12 }}>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate({ page: "cart" }); }}>← Back to bag</a>
        </div>
        <h1 className="serif-display" style={{ fontSize: "clamp(40px, 5vw, 72px)", margin: "0 0 32px", letterSpacing: "-0.03em" }}>Checkout.</h1>

        <div className="checkout-grid">
          <div>
            <div className="steps">
              {[
                { n: 1, name: "Contact" },
                { n: 2, name: "Shipping" },
                { n: 3, name: "Payment" },
              ].map(s => (
                <div key={s.n} className={`step ${step === s.n ? "active" : ""} ${step > s.n ? "done" : ""}`} onClick={() => step > s.n && setStep(s.n)}>
                  <div className="step-num">STEP {String(s.n).padStart(2, "0")}{step > s.n && " ✓"}</div>
                  <div className="step-name">{s.name}</div>
                </div>
              ))}
            </div>

            {step === 1 && (
              <div className="checkout-section">
                <h2>Contact</h2>
                <p style={{ color: "var(--muted)", margin: "-12px 0 24px" }}>We'll send your receipt and dispatch updates here.</p>
                <div className="field">
                  <label className="field-label">Email</label>
                  <input className={`field-input ${errors.email ? "invalid" : ""}`} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
                  {errors.email && <div className="field-error">{errors.email}</div>}
                </div>
                <div className="field">
                  <label className="field-label">Phone</label>
                  <input className={`field-input ${errors.phone ? "invalid" : ""}`} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+65 9123 4567" />
                  {errors.phone && <div className="field-error">{errors.phone}</div>}
                </div>
                <label style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 16, fontSize: 14 }}>
                  <input type="checkbox" defaultChecked /> Email me about new arrivals and field journal stories
                </label>
                <div style={{ marginTop: 32 }}>
                  <button className="btn btn-primary btn-lg" onClick={next}>Continue to shipping <Icon name="arrow-right" size={16} /></button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="checkout-section">
                <h2>Shipping address</h2>
                <div className="row-2">
                  <div className="field">
                    <label className="field-label">First name</label>
                    <input className={`field-input ${errors.firstName ? "invalid" : ""}`} value={form.firstName} onChange={(e) => set("firstName", e.target.value)} />
                    {errors.firstName && <div className="field-error">{errors.firstName}</div>}
                  </div>
                  <div className="field">
                    <label className="field-label">Last name</label>
                    <input className={`field-input ${errors.lastName ? "invalid" : ""}`} value={form.lastName} onChange={(e) => set("lastName", e.target.value)} />
                    {errors.lastName && <div className="field-error">{errors.lastName}</div>}
                  </div>
                </div>
                <div className="field">
                  <label className="field-label">Street address</label>
                  <input className={`field-input ${errors.address ? "invalid" : ""}`} value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="42 Carpenter Street" />
                  {errors.address && <div className="field-error">{errors.address}</div>}
                </div>
                <div className="row-2">
                  <div className="field">
                    <label className="field-label">Unit / floor</label>
                    <input className="field-input" value={form.unit} onChange={(e) => set("unit", e.target.value)} placeholder="#03-12 (optional)" />
                  </div>
                  <div className="field">
                    <label className="field-label">Postal code</label>
                    <input className={`field-input ${errors.postcode ? "invalid" : ""}`} value={form.postcode} onChange={(e) => set("postcode", e.target.value)} placeholder="059919" />
                    {errors.postcode && <div className="field-error">{errors.postcode}</div>}
                  </div>
                </div>
                <div style={{ marginTop: 24, padding: 16, background: "var(--cream-warm)", display: "flex", gap: 12, alignItems: "center", fontSize: 14 }}>
                  <Icon name="truck" size={18} /> Standard delivery 1–2 days · Free over S$120
                </div>
                <div style={{ marginTop: 32, display: "flex", gap: 12 }}>
                  <button className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                  <button className="btn btn-primary btn-lg" onClick={next}>Continue to payment <Icon name="arrow-right" size={16} /></button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="checkout-section">
                <h2>Payment</h2>
                <p style={{ color: "var(--muted)", margin: "-12px 0 24px", display: "flex", gap: 8, alignItems: "center" }}>
                  <Icon name="lock" size={14} /> Encrypted, never stored.
                </p>
                {[
                  { id: "card", label: "Credit or debit card", sub: "Visa, Mastercard, Amex" },
                  { id: "paynow", label: "PayNow", sub: "Singapore QR transfer" },
                  { id: "applepay", label: "Apple Pay", sub: "One tap" },
                ].map(m => (
                  <div key={m.id} className={`payment-method ${form.payment === m.id ? "selected" : ""}`} onClick={() => set("payment", m.id)}>
                    <div className="radio-dot" />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{m.label}</div>
                      <div style={{ fontSize: 12, color: "var(--muted)" }}>{m.sub}</div>
                    </div>
                  </div>
                ))}
                {form.payment === "card" && (
                  <div style={{ marginTop: 16, padding: 24, background: "var(--cream)", border: "1px solid var(--line)" }}>
                    <div className="field">
                      <label className="field-label">Name on card</label>
                      <input className={`field-input ${errors.cardName ? "invalid" : ""}`} value={form.cardName} onChange={(e) => set("cardName", e.target.value)} />
                      {errors.cardName && <div className="field-error">{errors.cardName}</div>}
                    </div>
                    <div className="field">
                      <label className="field-label">Card number</label>
                      <input className={`field-input ${errors.cardNumber ? "invalid" : ""}`} value={form.cardNumber} onChange={(e) => set("cardNumber", e.target.value)} placeholder="•••• •••• •••• ••••" />
                      {errors.cardNumber && <div className="field-error">{errors.cardNumber}</div>}
                    </div>
                    <div className="row-2">
                      <div className="field">
                        <label className="field-label">Expiry</label>
                        <input className={`field-input ${errors.cardExp ? "invalid" : ""}`} value={form.cardExp} onChange={(e) => set("cardExp", e.target.value)} placeholder="MM/YY" />
                        {errors.cardExp && <div className="field-error">{errors.cardExp}</div>}
                      </div>
                      <div className="field">
                        <label className="field-label">CVC</label>
                        <input className={`field-input ${errors.cardCvc ? "invalid" : ""}`} value={form.cardCvc} onChange={(e) => set("cardCvc", e.target.value)} placeholder="123" />
                        {errors.cardCvc && <div className="field-error">{errors.cardCvc}</div>}
                      </div>
                    </div>
                  </div>
                )}
                <div style={{ marginTop: 32, display: "flex", gap: 12 }}>
                  <button className="btn btn-outline" onClick={() => setStep(2)}>Back</button>
                  <button className="btn btn-amber btn-lg" onClick={next}>
                    <Icon name="lock" size={14} /> Place order — {fmt(total)}
                  </button>
                </div>
              </div>
            )}
          </div>

          <aside className="summary">
            <h2>Your order</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 20 }}>
              {items.map(item => (
                <div key={item.lineId} style={{ display: "grid", gridTemplateColumns: "60px 1fr auto", gap: 12, alignItems: "center" }}>
                  <div style={{ aspectRatio: "1/1", background: "var(--cream-deep)", overflow: "hidden", position: "relative" }}>
                    <img src={item.image} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <span style={{ position: "absolute", top: -4, right: -4, background: "var(--green-deep)", color: "var(--cream)", borderRadius: 999, width: 18, height: 18, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Geist Mono" }}>{item.qty}</span>
                  </div>
                  <div>
                    <div className="serif" style={{ fontSize: 14, lineHeight: 1.2 }}>{item.name}</div>
                    {Object.keys(item.variants || {}).length > 0 && <div style={{ fontSize: 11, color: "var(--muted)" }}>{Object.values(item.variants).join(" · ")}</div>}
                  </div>
                  <div style={{ fontSize: 13, fontFamily: "Geist Mono" }}>{fmt(item.price * item.qty)}</div>
                </div>
              ))}
            </div>
            <div style={{ borderTop: "1px solid var(--line)", paddingTop: 16 }}>
              <div className="summary-row"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
              <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? "Free" : fmt(shipping)}</span></div>
              <div className="summary-row total"><span>Total</span><span>{fmt(total)}</span></div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

window.CartPage = CartPage;
window.CheckoutPage = CheckoutPage;
