"use client";

import { useEffect, useMemo, useState } from "react";

type Product = { id: number; name: string; category: "Tops" | "Bottoms" | "Outerwear" | "Sets"; price: number; color: string; image: string; tag?: string };

const products: Product[] = [
  { id: 1, name: "Structure Overshirt", category: "Outerwear", price: 420, color: "Sand", tag: "NEW", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=86" },
  { id: 2, name: "Relaxed Column Trouser", category: "Bottoms", price: 310, color: "Charcoal", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=1000&q=86" },
  { id: 3, name: "Contour Polo", category: "Tops", price: 260, color: "Ivory", tag: "BESTSELLER", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=86" },
  { id: 4, name: "Studio Set", category: "Sets", price: 520, color: "Earth", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=86" },
  { id: 5, name: "Arc Half-Zip", category: "Tops", price: 350, color: "Clay", tag: "LIMITED", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=86" },
  { id: 6, name: "Form Cargo", category: "Bottoms", price: 380, color: "Black", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=86" },
  { id: 7, name: "Soft Volume Jacket", category: "Outerwear", price: 460, color: "Stone", image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?auto=format&fit=crop&w=1000&q=86" },
  { id: 8, name: "Everyday Wide-Leg", category: "Bottoms", price: 340, color: "Olive", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=86" }
];

const money = (value: number) => `₵${value.toLocaleString("en-GH")}`;

export default function Home() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [colour, setColour] = useState("All");
  const [sort, setSort] = useState("featured");
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState<{product: Product; quantity: number; size: string}[]>([]);

  useEffect(() => { document.body.classList.toggle("locked", cartOpen); return () => document.body.classList.remove("locked"); }, [cartOpen]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => (category === "All" || p.category === category) && (colour === "All" || p.color === colour) && `${p.name} ${p.category} ${p.color}`.toLowerCase().includes(search.toLowerCase()));
    if (sort === "low") list = [...list].sort((a,b) => a.price-b.price);
    if (sort === "high") list = [...list].sort((a,b) => b.price-a.price);
    return list;
  }, [category, colour, search, sort]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  function addToBag() {
    if (!quickView || !selectedSize) return;
    setCart((current) => { const index = current.findIndex((item) => item.product.id === quickView.id && item.size === selectedSize); if (index >= 0) return current.map((item, i) => i === index ? {...item, quantity: item.quantity + 1} : item); return [...current, {product: quickView, quantity: 1, size: selectedSize}]; });
    setQuickView(null); setSelectedSize(""); setCartOpen(true);
  }

  function changeQuantity(id: number, size: string, delta: number) { setCart((current) => current.map((item) => item.product.id === id && item.size === size ? {...item, quantity: item.quantity + delta} : item).filter((item) => item.quantity > 0)); }

  return <>
    <div className="announcement">COMPLIMENTARY ACCRA DELIVERY OVER ₵700 · NEW DROP NOW LIVE</div>
    <header className="header">
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
      <a className="wordmark" href="#home">XARNN<span>®</span></a>
      <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
        <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a><a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a><a href="#fit" onClick={() => setMenuOpen(false)}>Find your fit</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a>
      </nav>
      <button className="bag-button" onClick={() => setCartOpen(true)}>Bag <span>{cartCount}</span></button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-image" role="img" aria-label="XARNN editorial campaign" />
        <div className="hero-shade" />
        <div className="hero-content"><p className="eyebrow light">THE XARNN EVERYDAY COLLECTION</p><h1>Style that<br /><em>moves different.</em></h1><p>Considered pieces for confidence, comfort and individuality.</p><div className="hero-actions"><a className="button button-glass" href="#shop">Shop collection</a><a className="button button-outline" href="#about">Explore XARNN</a></div></div>
        <span className="hero-caption">XARNN® — ACCRA, GHANA</span>
      </section>

      <div className="ticker"><span>BUILT DIFFERENT</span><span>DESIGNED TO MOVE</span><span>BORN DIFFERENT</span><span>GOOD FIT. GOOD ENERGY.</span></div>

      <section className="collections section-shell" id="collections">
        <div className="section-heading"><div><p className="eyebrow">START YOUR ROTATION</p><h2>Find your <em>everyday.</em></h2></div><a className="arrow-link" href="#shop">Shop all ↗</a></div>
        <div className="collection-grid">
          {[["Tops","01 / THE TOPS EDIT","Easy layers. Big energy."],["Bottoms","02 / THE BOTTOMS EDIT","Room to move. Made to last."],["Outerwear","03 / THE OUTERWEAR EDIT","Structure for every forecast."],["Sets","04 / THE SET EDIT","One look. Fully considered."]].map(([name,label,copy]) => <button className="collection-card" key={name} onClick={() => {setCategory(name); document.querySelector("#shop")?.scrollIntoView({behavior:"smooth"});}}><span>{label}</span><strong>{copy}</strong><b>Shop {name} ↗</b></button>)}
        </div>
      </section>

      <section className="shop section-shell" id="shop">
        <div className="section-heading"><div><p className="eyebrow">THE XARNN ROTATION</p><h2>Pieces to <em>move in.</em></h2></div><span className="catalogue-count">{filtered.length.toString().padStart(2,"0")} PIECES</span></div>
        <div className="tools"><label className="search"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tops, sets, jackets…" /></label><select value={category} onChange={(e) => setCategory(e.target.value)}><option>All</option><option>Tops</option><option>Bottoms</option><option>Outerwear</option><option>Sets</option></select><select value={colour} onChange={(e) => setColour(e.target.value)}><option>All</option>{[...new Set(products.map(p => p.color))].map(c => <option key={c}>{c}</option>)}</select><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
        <p className="result-line">Showing {filtered.length} of {products.length} pieces</p>
        <div className="product-grid">{filtered.map((product) => <article className="product-card" key={product.id}><button className="product-photo" onClick={() => {setQuickView(product); setSelectedSize("");}} aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" /><span>{product.tag || product.category}</span></button><div className="card-meta"><h3>{product.name}</h3><strong>{money(product.price)}</strong></div><p>{product.category} · {product.color}</p></article>)}</div>
      </section>

      <section className="fit-section" id="fit"><div className="fit-inner"><div className="fit-copy"><p className="eyebrow">FIT IS PERSONAL</p><h2>Find your<br /><em>kind of fit.</em></h2><p>Three builds, three ways to wear it. Find the silhouette that feels like you.</p><div className="fit-tabs"><button className="active">SLIM</button><button>REGULAR</button><button>PLUS</button></div></div><div className="fit-photo"><img src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=86" alt="XARNN relaxed fit inspiration" /></div></div></section>

      <section className="about section-shell" id="about"><p className="eyebrow">A BRAND IN MOTION / ACCRA, GHANA</p><div><h2>More than clothing.<br /><em>A way of moving.</em></h2><p>XARNN creates considered everyday pieces for people who refuse to stand still. Designed in Ghana, our fits balance expressive detail with practical comfort—built for the heat, the city, and every place between.</p></div></section>

      <section className="newsletter section-shell"><p className="eyebrow">PRIVATE ACCESS</p><h2>Be first to the next <em>drop.</em></h2><form onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="Email address" required /><button aria-label="Subscribe">→</button></form></section>
    </main>

    <footer className="footer"><div className="footer-main"><div><a className="wordmark footer-mark" href="#home">XARNN<span>®</span></a><p>Built Different.<br />Born Different.</p></div><div><h3>Explore</h3><a href="#shop">Shop all</a><a href="#fit">Find your fit</a></div><div><h3>Information</h3><a href="#about">About XARNN</a><a href="#">Delivery & pickup</a></div></div><div className="footer-bottom"><span>© XARNN 2026</span><span>MADE TO MOVE.</span></div></footer>

    <div className={cartOpen ? "scrim show" : "scrim"} onClick={() => setCartOpen(false)} />
    <aside className={cartOpen ? "cart-drawer open" : "cart-drawer"} aria-hidden={!cartOpen}><div className="drawer-head"><div><p className="eyebrow">YOUR ROTATION</p><h2>Your bag <span>({cartCount})</span></h2></div><button className="close-button" onClick={() => setCartOpen(false)}>×</button></div><div className="cart-items">{cart.length === 0 ? <div className="empty-bag"><p>Your bag is ready for a new piece.</p><button className="button button-dark" onClick={() => setCartOpen(false)}>Continue shopping</button></div> : cart.map((item) => <article className="cart-line" key={`${item.product.id}-${item.size}`}><img src={item.product.image} alt="" /><div className="line-copy"><b>{item.product.name}</b><span className="line-meta">{item.product.color} · Size {item.size}</span><strong>{money(item.product.price)}</strong><div className="quantity"><button onClick={() => changeQuantity(item.product.id,item.size,-1)}>−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.product.id,item.size,1)}>+</button></div></div></article>)}</div>{cart.length > 0 && <><form className="delivery-form"><h3>Delivery & pickup</h3><label>Full name<input required placeholder="Customer name" /></label><label>Phone number<input required placeholder="055 000 0000" /></label><label>Region<select required><option>Greater Accra</option><option>Ashanti</option><option>Bono East</option><option>Other Ghana region</option></select></label><label>Fulfilment<select><option>Local delivery</option><option>Pickup — Accra</option><option>Pickup — Techiman</option><option>Standard shipping</option></select></label><label>Address / pickup note<textarea placeholder="Area, landmark or pickup details" /></label></form><div className="cart-foot"><div className="cart-total"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><button className="button button-dark" onClick={(e) => e.preventDefault()}>Review order</button><p>Delivery and collection details confirmed before ordering.</p></div></>}</aside>

    {quickView && <div className="modal-backdrop" onMouseDown={(e) => {if(e.target === e.currentTarget) setQuickView(null);}}><div className="product-dialog" role="dialog" aria-modal="true"><button className="close-button modal-x" onClick={() => setQuickView(null)}>×</button><div className="modal-content"><div className="modal-image"><img src={quickView.image} alt={quickView.name} /></div><div className="modal-info"><p className="eyebrow">{quickView.category} / XARNN</p><h2>{quickView.name}</h2><strong>{money(quickView.price)}</strong><p>Clean construction, easy movement and a considered everyday silhouette.</p><div className="size-options">{["XS","S","M","L","XL","XXL"].map((size) => <button className={selectedSize === size ? "size selected" : "size"} key={size} onClick={() => setSelectedSize(size)}>{size}</button>)}</div><div className="modal-buy"><button className="button button-dark" onClick={addToBag}>Add to bag</button></div></div></div></div></div>}
  </>;
}
