import { useEffect, useMemo, useRef, useState } from "react";

const categories = ["All", "Tees", "Hoodies", "Bottoms"];
const whatsappNumber = "254794933970";
const pickupMtaaniAgentsUrl = "https://new.pickupmtaani.com/agents";
const standardSizes = ["S", "M", "L", "XL"];
const sizeLabels = { S: "Small", M: "Medium", L: "Large", XL: "Extra Large" };
const dailyVerses = [
  { text: "Be ye transformed by the renewing of your mind.", reference: "Romans 12:2" },
  { text: "For we walk by faith, not by sight.", reference: "2 Corinthians 5:7" },
  { text: "I can do all things through Christ which strengtheneth me.", reference: "Philippians 4:13" },
  { text: "Be still, and know that I am God.", reference: "Psalm 46:10" },
  { text: "Trust in the LORD with all thine heart.", reference: "Proverbs 3:5" },
  { text: "They that wait upon the LORD shall renew their strength.", reference: "Isaiah 40:31" },
  { text: "Let all your things be done with charity.", reference: "1 Corinthians 16:14" },
];

function getVerseForToday() {
  const now = new Date();
  const dayNumber = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  return dailyVerses[dayNumber % dailyVerses.length];
}

const previewProducts = [
  {
    id: 1,
    name: "Milele graphic tee",
    category: "Tees",
    price: 1500,
    sizes: standardSizes,
    badge: "Best seller",
    image: "/products/milele-graphic-tee-front.jpeg",
    image_alt: "Black graphic tee with blue MILELE lettering on the front",
    back_image: "/products/milele-graphic-tee-back.jpeg",
    back_image_alt: "Black graphic tee with Mwana wa Yesu and dove print on the back",
  },
  {
    id: 2,
    name: "Walk by Faith hoodie",
    category: "Hoodies",
    price: null,
    sizes: [],
    coming_soon: true,
    badge: "Coming Soon",
    image: "/products/hoodie-coming-soon.jpeg",
    image_alt: "Coming soon announcement for the hoodie",
  },
  {
    id: 3,
    name: "Maono graphic tee",
    category: "Tees",
    price: 1500,
    sizes: standardSizes,
    badge: "",
    image: "/products/maono-graphic-tee-front.jpeg",
    image_alt: "Red graphic tee with white MAONO lettering",
    back_image: "/products/maono-graphic-tee-back.jpeg",
    back_image_alt: "Red graphic tee with KUJA KWA YESU KUNA URADI print on the back",
  },
  {
    id: 4,
    name: "Eternal graphic tee",
    category: "Tees",
    price: 1500,
    sizes: standardSizes,
    badge: "New drop",
    image: "/products/eternal-graphic-tee-front.jpeg",
    image_alt: "White graphic tee with blue ETERNAL lettering on the front",
    back_image: "/products/eternal-graphic-tee-back.jpeg",
    back_image_alt: "White tee with blue He Was Brought to Earth to Give Us Eternal Life print on the back",
  },
  {
    id: 5,
    name: "Visions graphic tee",
    category: "Tees",
    price: 1500,
    sizes: standardSizes,
    badge: "New drop",
    image: "/products/visions-graphic-tee-front.jpeg",
    image_alt: "White graphic tee with black VISIONS lettering on the front",
    back_image: "/products/visions-graphic-tee-back.jpeg",
    back_image_alt: "White tee with Kenya, Nairobi, and Proverbs 29:18 print on the back",
  },
  {
    id: 6,
    name: "Visions green graphic tee",
    category: "Tees",
    price: 1500,
    sizes: standardSizes,
    badge: "New drop",
    image: "/products/visions-green-graphic-tee-front.jpeg",
    image_alt: "Green graphic tee with yellow VISIONS lettering on the front",
    back_image: "/products/visions-green-graphic-tee-back.jpeg",
    back_image_alt: "Green graphic tee with GOD GAVE ME THOSE VISIONS print on the back",
  },
  {
    id: 7,
    name: "Milele and Maombi graphic tee",
    category: "Tees",
    price: 1500,
    sizes: standardSizes,
    badge: "New drop",
    image: "/products/milele-maombi-graphic-tee-front.jpeg",
    image_alt: "White graphic tee with red MILELE lettering on the front",
    back_image: "/products/milele-maombi-graphic-tee-back.jpeg",
    back_image_alt: "White graphic tee with MAOMBI prayer illustration on the back",
  },
  {
    id: 8,
    name: "Kuja Kwa Yesu graphic tee",
    category: "Tees",
    price: 1500,
    sizes: standardSizes,
    badge: "New drop",
    image: "/products/kuja-kwa-yesu-tee-front.jpeg",
    image_alt: "Charcoal tee with gold MILELE lettering and stars on the front",
    back_image: "/products/kuja-kwa-yesu-tee-back.jpeg",
    back_image_alt: "Charcoal tee with gold KUJA KWA YESU lettering on the back",
  },
  {
    id: 9,
    name: "Bottoms",
    category: "Bottoms",
    price: null,
    sizes: [],
    coming_soon: true,
    badge: "Coming Soon",
    image: "/products/hoodie-coming-soon.jpeg",
    image_alt: "Coming soon announcement for bottoms",
  },
];

function Icon({ name, size = 20 }) {
  const paths = {
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    close: <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    rotate: <><path d="M20 7v5h-5" /><path d="M4 17v-5h5" /><path d="M5.6 9A7 7 0 0 1 17.5 6L20 12" /><path d="M18.4 15A7 7 0 0 1 6.5 18L4 12" /></>,
  };
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

function formatSize(size) {
  return `${sizeLabels[size] || size} (${size})`;
}

function OptimizedProductImage({ src, alt, className, loading = "lazy" }) {
  const optimizedSrc = src
    .replace(/^\/products\//, "/products/optimized/")
    .replace(/\.jpe?g$/i, ".webp");
  return (
    <picture className="responsive-product-image">
      <source srcSet={optimizedSrc} type="image/webp" />
      <img className={className} src={src} alt={alt} loading={loading} decoding="async" />
    </picture>
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState(() => {
    if (typeof window === "undefined") return {};
    try {
      const savedCart = window.localStorage.getItem("dfc-cart");
      return savedCart ? JSON.parse(savedCart) : {};
    } catch {
      return {};
    }
  });
  const [selectedSizes, setSelectedSizes] = useState({});
  const [pickupPoint, setPickupPoint] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [flippedProducts, setFlippedProducts] = useState({});
  const [dailyVerse, setDailyVerse] = useState(getVerseForToday);
  const [heroVideoPaused, setHeroVideoPaused] = useState(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
  const heroVideoRef = useRef(null);
  const heroVideoPlaysRef = useRef(0);
  const [showHeroTee, setShowHeroTee] = useState(false);
  const [heroShirtPaused, setHeroShirtPaused] = useState(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
  const [detailProduct, setDetailProduct] = useState(null);
  const [detailImage, setDetailImage] = useState("");

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pauseForReducedMotion = (event) => {
      if (event.matches) {
        heroVideoRef.current?.pause();
        setHeroShirtPaused(true);
      }
    };
    motionPreference.addEventListener("change", pauseForReducedMotion);
    return () => motionPreference.removeEventListener("change", pauseForReducedMotion);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("dfc-cart", JSON.stringify(cart));
    } catch {
      // The bag remains usable when browser storage is unavailable.
    }
  }, [cart]);

  useEffect(() => {
    if (!detailProduct) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function handleKeyDown(event) {
      if (event.key === "Escape") setDetailProduct(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [detailProduct]);

  useEffect(() => {
    if (!cartOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function handleKeyDown(event) {
      if (event.key === "Escape") setCartOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [cartOpen]);

  useEffect(() => {
    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const timeoutId = window.setTimeout(
      () => setDailyVerse(getVerseForToday()),
      nextMidnight.getTime() - now.getTime() + 50,
    );
    return () => window.clearTimeout(timeoutId);
  }, [dailyVerse]);

  useEffect(() => {
    let active = true;
    fetch("/api/products/")
      .then((response) => {
        if (!response.ok) throw new Error("The product service is unavailable.");
        return response.json();
      })
      .then((data) => {
        if (active) setProducts(Array.isArray(data.results) ? data.results : previewProducts);
      })
      .catch(() => {
        if (active) {
          setProducts(previewProducts);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const visibleProducts = useMemo(
    () => activeCategory === "All"
      ? products
      : products.filter((product) => product.category === activeCategory),
    [activeCategory, products],
  );
  const cartItems = useMemo(
    () => {
      const productsById = new Map(products.map((product) => [String(product.id), product]));
      return Object.entries(cart).flatMap(([key, quantity]) => {
        const separator = key.lastIndexOf(":");
        const product = productsById.get(key.slice(0, separator));
        if (!product) return [];
        return [{
          ...product,
          size: key.slice(separator + 1),
          cartKey: key,
          quantity,
        }];
      });
    },
    [cart, products],
  );
  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  function addToBag(product) {
    if (product.coming_soon || product.price == null) return;
    const size = selectedSizes[product.id];
    if (!size) {
      setNotice(`Choose a size for ${product.name} first`);
      window.setTimeout(() => setNotice(""), 2400);
      return;
    }
    const key = `${product.id}:${size}`;
    setCart((items) => ({ ...items, [key]: (items[key] || 0) + 1 }));
    setNotice(`${product.name} (${size}) added to your bag`);
    window.setTimeout(() => setNotice(""), 2400);
  }

  function toggleProductSide(productId) {
    setFlippedProducts((flipped) => ({ ...flipped, [productId]: !flipped[productId] }));
  }

  function openProductDetails(product) {
    setDetailProduct(product);
    setDetailImage(product.image);
  }

  function changeQuantity(cartItemKey, amount) {
    setCart((items) => {
      const quantity = (items[cartItemKey] || 0) + amount;
      if (quantity <= 0) {
        const nextItems = { ...items };
        delete nextItems[cartItemKey];
        return nextItems;
      }
      return { ...items, [cartItemKey]: quantity };
    });
  }

  function getWhatsAppOrderUrl() {
    const lines = cartItems.map((item) =>
      `${item.name} — Size: ${formatSize(item.size)} x${item.quantity} — KES ${(item.price * item.quantity).toLocaleString("en-KE")}`,
    );
    const deliveryDetails = pickupPoint.trim()
      ? [`Pickup Mtaani collection point: ${pickupPoint.trim()}`, "Delivery fee: To be confirmed"]
      : ["Delivery details and fee: To be confirmed"];
    const message = [
      "Hello DopeForChrist Collection, I'd like to place this order:",
      "",
      ...lines,
      "",
      ...deliveryDetails,
      `Product subtotal: KES ${cartTotal.toLocaleString("en-KE")}`,
    ].join("\n");
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="announcement">
        <span>Faith in every thread</span>
        <span className="announcement-separator">✳</span>
        <span>Nationwide delivery via Pickup Mtaani</span>
      </div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="DopeForChrist Collection home">
          <span className="wordmark-mark">DFC<span>®</span></span>
          <span className="wordmark-name">DOPEFORCHRIST <i>COLLECTION</i></span>
        </a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a href="#collection" onClick={closeMenu}>Shop</a>
          <a href="#delivery" onClick={closeMenu}>Delivery & support</a>
          <a href="#story" onClick={closeMenu}>Our story</a>
          <a href="#values" onClick={closeMenu}>Our values</a>
        </nav>
        <button className="bag-button" type="button" onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${cartCount} items`}>
          <Icon name="bag" />
          <span className="bag-label">Bag</span>
          <span className="bag-count">{cartCount}</span>
        </button>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Faith forward. Street ready.</p>
            <h1>Wear the<br />Word<span className="hero-period">.</span></h1>
            <p className="hero-description">More than what you wear. A reminder of who you are, wherever you go.</p>
            <a className="button button-dark" href="#collection">Shop the collection <Icon name="arrow" size={17} /></a>
            <div className="hero-note"><span className="note-star">✳</span><span>Made for purpose.<br />Worn with conviction.</span></div>
          </div>
          <div className="hero-image-wrap">
            {showHeroTee ? (
              <>
                <div className="hero-spin-scene" role="img" aria-label="Milele graphic tee, rotating front and back views">
                  <div className={`hero-spin-shirt${heroShirtPaused ? " is-paused" : ""}`}>
                    <div className="hero-spin-face">
                      <OptimizedProductImage
                        className="hero-spin-image"
                        src="/products/milele-graphic-tee-front.jpeg"
                        alt=""
                        loading="eager"
                      />
                    </div>
                    <div className="hero-spin-face hero-spin-back" aria-hidden="true">
                      <OptimizedProductImage
                        className="hero-spin-image"
                        src="/products/milele-graphic-tee-back.jpeg"
                        alt=""
                        loading="eager"
                      />
                    </div>
                  </div>
                </div>
                <div className="hero-image-tag"><span>FRONT + BACK VIEWS</span><strong>MILELE GRAPHIC TEE</strong></div>
                <div className="hero-index">FRONT <span className="hero-index-rule" /> BACK</div>
              </>
            ) : (
              <video
                ref={heroVideoRef}
                className="hero-video"
                src="/products/collection-preview.mp4"
                autoPlay={!heroVideoPaused}
                muted
                playsInline
                preload="metadata"
                poster="/products/maono-graphic-tee-front.jpeg"
                aria-label="DopeForChrist Collection product video"
                onPlay={() => setHeroVideoPaused(false)}
                onPause={() => setHeroVideoPaused(true)}
                onEnded={() => {
                  const video = heroVideoRef.current;
                  if (!video) return;
                  heroVideoPlaysRef.current += 1;
                  if (heroVideoPlaysRef.current >= 2) {
                    setShowHeroTee(true);
                    return;
                  }
                  video.currentTime = 0;
                  video.play().then(
                    () => setHeroVideoPaused(false),
                    (error) => {
                      console.error("Unable to replay collection video.", error);
                      setHeroVideoPaused(true);
                    }
                  );
                }}
              />
            )}
            <button
              className={`hero-media-toggle${showHeroTee ? " hero-shirt-toggle" : ""}`}
              type="button"
              aria-label={
                showHeroTee
                  ? heroShirtPaused ? "Resume t-shirt rotation" : "Pause t-shirt rotation"
                  : heroVideoPaused ? "Resume collection video" : "Pause collection video"
              }
              aria-pressed={showHeroTee ? heroShirtPaused : heroVideoPaused}
              onClick={() => {
                if (showHeroTee) {
                  setHeroShirtPaused((paused) => !paused);
                  return;
                }
                const video = heroVideoRef.current;
                if (video?.paused) {
                  video.play().catch((error) => {
                    console.error("Unable to resume collection video playback.", error);
                  });
                } else {
                  video?.pause();
                }
              }}
            >
              {showHeroTee
                ? heroShirtPaused ? "Resume rotation" : "Pause rotation"
                : heroVideoPaused ? "Resume video" : "Pause video"}
            </button>
          </div>
          <div className="hero-side-label">DOPEFORCHRIST COLLECTION · NAIROBI, KENYA</div>
        </section>

        <div className="verse-strip" id="values">
          <span className="strip-star">✳</span>
          <p>“{dailyVerse.text}” <span>— {dailyVerse.reference}</span></p>
          <span className="strip-star">✳</span>
          <span className="strip-caption">Verse of the day · KJV</span>
        </div>

        <section className="collection section-shell" id="collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> The collection</p>
              <h2>Everyday pieces.<br /><span>Everlasting meaning.</span></h2>
            </div>
            <p className="section-aside">Thoughtful fits, everyday comfort, and a message worth carrying.</p>
          </div>
          <div className="collection-toolbar">
            <div className="category-filters" aria-label="Filter products by category">
              {categories.map((category) => (
                <button key={category} className={activeCategory === category ? "filter-chip active" : "filter-chip"} onClick={() => setActiveCategory(category)}>
                  {category}
                </button>
              ))}
            </div>
            <span className="product-total">Showing {visibleProducts.length} pieces</span>
          </div>
          {loading ? (
            <div className="catalog-message">Loading the collection<span className="loading-dots">...</span></div>
          ) : visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map((product, index) => (
                <article className="product-card" key={product.id}>
                  <div className="product-photo-wrap">
                    <div className={`product-image-flip${flippedProducts[product.id] ? " is-flipped" : ""}`}>
                      <div className="product-flip-face product-flip-front" aria-hidden={Boolean(flippedProducts[product.id])}>
                        <button className="product-image-button" type="button" onClick={() => openProductDetails(product)} aria-label={`View details for ${product.name}`}>
                          <OptimizedProductImage className="product-photo" src={product.image} alt={product.image_alt} />
                        </button>
                      </div>
                      {product.back_image && (
                        <div className="product-flip-face product-flip-back" aria-hidden={!flippedProducts[product.id]}>
                          <OptimizedProductImage className="product-photo" src={product.back_image} alt={product.back_image_alt || `Back view of ${product.name}`} />
                        </div>
                      )}
                    </div>
                    {product.badge && <span className="product-badge">{product.badge}</span>}
                    {product.back_image && (
                      <button className="view-side-button" type="button" onClick={() => toggleProductSide(product.id)} aria-pressed={Boolean(flippedProducts[product.id])} aria-label={`${flippedProducts[product.id] ? "Show front" : "Show back"} of ${product.name}`}>
                        <Icon name="rotate" size={15} />
                        {flippedProducts[product.id] ? "See front" : "See back"}
                      </button>
                    )}
                    {!product.coming_soon && (
                      <button className="quick-add" type="button" onClick={() => addToBag(product)} aria-label={`Add ${product.name} to bag`}>
                        <Icon name="plus" size={19} />
                      </button>
                    )}
                    <span className="product-number">0{index + 1}</span>
                  </div>
                  <div className="product-info">
                    <div><p className="product-category">{product.category}</p><h3><button className="product-name-button" type="button" onClick={() => openProductDetails(product)}>{product.name}</button></h3></div>
                    {product.price != null && <p className="product-price">KES {product.price.toLocaleString("en-KE")}</p>}
                  </div>
                  {!product.coming_soon && (
                    <div className="size-picker">
                      <span className="size-picker-label" id={`size-label-${product.id}`}>Choose size</span>
                      <div className="size-options" role="group" aria-labelledby={`size-label-${product.id}`}>
                        {(product.sizes?.length ? product.sizes : standardSizes).map((size) => (
                          <button
                            key={size}
                            className={selectedSizes[product.id] === size ? "size-option selected" : "size-option"}
                            type="button"
                            aria-label={`${sizeLabels[size] || size} (${size})`}
                            aria-pressed={selectedSizes[product.id] === size}
                            onClick={() => setSelectedSizes((selected) => ({ ...selected, [product.id]: size }))}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : <div className="catalog-message">No pieces in this category just yet.</div>}
        </section>

        <section className="story" id="story">
          <div className="story-image-wrap">
            <img src="/products/milele-graphic-tee-back.jpeg" alt="DopeForChrist Mwana wa Yesu back print" width="896" height="1195" loading="lazy" decoding="async" />
            <span className="story-stamp">FAITH<br />OVER<br />FEAR <i>✳</i></span>
          </div>
          <div className="story-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> More than a label</p>
            <h2>Put your<br />faith <span>on.</span></h2>
            <p>DopeForChrist Collection is for the ones who walk with purpose and wear their faith out loud. We believe what you wear can start a conversation, share a little hope, and remind you to keep going.</p>
            <a className="text-link" href="mailto:dopeforchrist@gmail.com">Get to know us <Icon name="arrow" size={17} /></a>
            <div className="story-signoff">Made with faith in Nairobi, Kenya <span>✳</span></div>
          </div>
        </section>

        <section className="customer-care section-shell" id="delivery">
          <div className="customer-care-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> Here to help</p>
            <h2>Shop with<br /><span>clarity.</span></h2>
            <p>Have a question before ordering? Reach out and we’ll help you confirm the details.</p>
          </div>
          <div className="customer-care-grid">
            <article className="customer-care-card">
              <span className="customer-care-number">01</span>
              <h3>Delivery & pickup</h3>
              <p>We deliver nationwide via Pickup Mtaani. We’ll confirm the delivery fee and estimated timing with you on WhatsApp.</p>
              <a href={pickupMtaaniAgentsUrl} target="_blank" rel="noopener noreferrer">Browse pickup points ↗</a>
            </article>
            <article className="customer-care-card">
              <span className="customer-care-number">02</span>
              <h3>Returns & exchanges</h3>
              <p>Please message us before ordering to confirm whether a return or exchange is available for your item.</p>
              <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello DopeForChrist Collection, could you please share the return and exchange options before I order?")}`} target="_blank" rel="noreferrer">Ask us on WhatsApp ↗</a>
            </article>
            <article className="customer-care-card">
              <span className="customer-care-number">03</span>
              <h3>Talk to a person</h3>
              <p>Ask us about sizing, current availability, or an order. We’re happy to help you choose with confidence.</p>
              <div className="customer-care-contact">
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp +254 794 933 970 ↗</a>
                <a href="mailto:dopeforchrist@gmail.com">dopeforchrist@gmail.com</a>
              </div>
            </article>
          </div>
        </section>
      </main>

      {detailProduct && (
        <div className="product-modal-overlay" role="presentation" onClick={() => setDetailProduct(null)}>
          <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-detail-title" onClick={(event) => event.stopPropagation()}>
            <button className="product-modal-close" type="button" onClick={() => setDetailProduct(null)} aria-label="Close product details">
              <Icon name="close" />
            </button>
            <div className="product-detail-gallery">
              <img src={detailImage} alt={detailProduct.image_alt} />
              {(detailProduct.image || detailProduct.back_image) && (
                <div className="product-detail-thumbnails" aria-label="Choose product view">
                  {[detailProduct.image, detailProduct.back_image].filter(Boolean).map((image, index) => (
                    <button
                      key={image}
                      className={detailImage === image ? "active" : ""}
                      type="button"
                      onClick={() => setDetailImage(image)}
                      aria-label={`View ${index === 0 ? "front" : "back"} of ${detailProduct.name}`}
                    >
                      <img src={image} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="product-detail-copy">
              <p className="product-category">{detailProduct.category}</p>
              <h2 id="product-detail-title">{detailProduct.name}</h2>
              {detailProduct.price != null ? (
                <p className="product-detail-price">KES {detailProduct.price.toLocaleString("en-KE")}</p>
              ) : (
                <p className="product-detail-price">Coming soon</p>
              )}
              <p className="product-detail-description">
                A faith-forward DopeForChrist piece made to carry a message wherever you go.
              </p>
              {!detailProduct.coming_soon ? (
                <>
                  <div className="product-detail-size">
                    <div className="product-detail-size-heading">
                      <span>Select size</span>
                      <a
                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello DopeForChrist Collection, can you advise me on sizing and availability for the ${detailProduct.name}?`)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Ask about sizing
                      </a>
                    </div>
                    <div className="size-options" role="group" aria-label={`Sizes for ${detailProduct.name}`}>
                      {(detailProduct.sizes?.length ? detailProduct.sizes : standardSizes).map((size) => (
                        <button
                          key={size}
                          className={selectedSizes[detailProduct.id] === size ? "size-option selected" : "size-option"}
                          type="button"
                          aria-pressed={selectedSizes[detailProduct.id] === size}
                          onClick={() => setSelectedSizes((selected) => ({ ...selected, [detailProduct.id]: size }))}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button className="button button-dark product-detail-add" type="button" onClick={() => addToBag(detailProduct)}>
                    Add to bag <Icon name="bag" size={17} />
                  </button>
                </>
              ) : (
                <button className="button button-dark product-detail-add" type="button" disabled>
                  Coming soon
                </button>
              )}
              <div className="product-detail-meta">
                <p><strong>Sizes</strong><span>{(detailProduct.sizes?.length ? detailProduct.sizes : standardSizes).join(", ")} · ask us to confirm availability</span></p>
                <p><strong>Delivery</strong><span>Nationwide via Pickup Mtaani; fee and timing confirmed on WhatsApp</span></p>
              </div>
            </div>
          </section>
        </div>
      )}

      <footer className="site-footer">
        <a className="footer-brand" href="#home">DFC<span>®</span></a>
        <p>Faith in every thread. © 2026 DopeForChrist Collection</p>
        <div className="footer-links">
          <a href="https://www.instagram.com/dopeforchristcollections/" target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp ↗</a>
          <a href="mailto:dopeforchrist@gmail.com">Email ↗</a>
        </div>
      </footer>
      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" onClick={(event) => event.stopPropagation()}>
            <div className="cart-header">
              <div><p className="eyebrow"><span className="eyebrow-line" /> Your selection</p><h2 id="cart-title">Your bag <span>({cartCount})</span></h2></div>
              <button className="cart-close" type="button" onClick={() => setCartOpen(false)} aria-label="Close cart"><Icon name="close" /></button>
            </div>
            {cartItems.length ? (
              <>
                <div className="cart-items">
                  {cartItems.map((item) => (
                    <article className="cart-item" key={item.cartKey}>
                      <OptimizedProductImage src={item.image} alt={item.image_alt} />
                      <div className="cart-item-details">
                        <p className="product-category">{item.category}</p>
                        <h3>{item.name}</h3>
                        <p className="cart-item-size">Size: {formatSize(item.size)}</p>
                        <p className="cart-item-price">KES {(item.price * item.quantity).toLocaleString("en-KE")}</p>
                        <div className="quantity-control" aria-label={`Quantity for ${item.name}, size ${item.size}`}>
                          <button type="button" onClick={() => changeQuantity(item.cartKey, -1)} aria-label={`Decrease ${item.name}, size ${item.size}`}><Icon name="minus" size={15} /></button>
                          <span>{item.quantity}</span>
                          <button type="button" onClick={() => changeQuantity(item.cartKey, 1)} aria-label={`Increase ${item.name}, size ${item.size}`}><Icon name="plus" size={15} /></button>
                        </div>
                      </div>
                      <button className="cart-remove" type="button" onClick={() => changeQuantity(item.cartKey, -item.quantity)} aria-label={`Remove ${item.name}, size ${item.size}`}>Remove</button>
                    </article>
                  ))}
                </div>
                <div className="cart-summary">
                  <div><span>Subtotal</span><strong>KES {cartTotal.toLocaleString("en-KE")}</strong></div>
                  <p>We’ll confirm the delivery fee and estimated timing with you via WhatsApp.</p>
                  <div className="cart-pickup-selection">
                    <label htmlFor="pickup-mtaani-point">Pickup Mtaani collection point</label>
                    <a href={pickupMtaaniAgentsUrl} target="_blank" rel="noopener noreferrer">
                      Browse live pickup points ↗
                    </a>
                    <input
                      id="pickup-mtaani-point"
                      type="text"
                      value={pickupPoint}
                      onChange={(event) => setPickupPoint(event.target.value)}
                      placeholder="Enter your preferred point"
                    />
                  </div>
                  <a className="button button-dark whatsapp-order" href={getWhatsAppOrderUrl()} target="_blank" rel="noreferrer">
                    Order via WhatsApp <Icon name="arrow" size={17} />
                  </a>
                </div>
              </>
            ) : (
              <div className="cart-empty">
                <Icon name="bag" size={30} />
                <h3>Your bag is waiting.</h3>
                <p>Add a piece from the collection to get started.</p>
                <button className="button button-dark" type="button" onClick={() => setCartOpen(false)}>Continue shopping <Icon name="arrow" size={17} /></button>
              </div>
            )}
          </aside>
        </div>
      )}
      {notice && <div className="toast" role="status">{notice}</div>}
    </>
  );
}

export default App;
