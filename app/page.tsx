'use client';

import { useMemo, useState } from 'react';

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  color: string;
  image: string;
  tag?: string;
};

const products: Product[] = [
  { id: 1, name: 'Structure Overshirt', category: 'Outerwear', price: 420, color: 'Sand', tag: 'New', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85' },
  { id: 2, name: 'Relaxed Column Trouser', category: 'Bottoms', price: 310, color: 'Charcoal', image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'Contour Polo', category: 'Tops', price: 260, color: 'Ivory', tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'Studio Set', category: 'Sets', price: 520, color: 'Earth', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85' },
  { id: 5, name: 'Arc Half-Zip', category: 'Tops', price: 350, color: 'Clay', tag: 'Limited', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'Form Cargo', category: 'Bottoms', price: 380, color: 'Black', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85' },
];

const money = (value: number) => `₵${value.toLocaleString('en-GH')}`;

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);

  const filtered = useMemo(() => selectedCategory === 'All' ? products : products.filter((product) => product.category === selectedCategory), [selectedCategory]);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      return existing
        ? current.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart((current) => current.map((item) => item.product.id === id ? { ...item, quantity: item.quantity + delta } : item).filter((item) => item.quantity > 0));
  };

  return (
    <>
      <div className="announcement">COMPLIMENTARY ACCRA DELIVERY OVER ₵700 · NEW DROP NOW LIVE</div>
      <header className="header">
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <a className="wordmark" href="#home" aria-label="XARNN home">XARNN<span>®</span></a>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our story</a>
        </nav>
        <button className="bag-button" onClick={() => setCartOpen(true)}>Bag <span>{cartCount}</span></button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" role="img" aria-label="XARNN editorial fashion campaign" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light">DROP 04 / GHANA</p>
            <h1>Built for wherever<br /><em>you move.</em></h1>
            <a className="button button-glass" href="#shop">Shop new collection <span>↗</span></a>
          </div>
        </section>

        <div className="ticker" aria-label="Brand values"><span>BUILT DIFFERENT</span><span>CONSIDERED FORM</span><span>MADE FOR EVERY DAY</span><span>BORN DIFFERENT</span></div>

        <section className="categories section-shell" id="categories">
          <div className="section-heading">
            <div><p className="eyebrow">START YOUR ROTATION</p><h2>Find your <em>everyday.</em></h2></div>
            <a className="arrow-link" href="#shop">View all →</a>
          </div>
          <div className="category-grid">
            {['Tops', 'Bottoms', 'Outerwear', 'Sets'].map((category, index) => (
              <button className="category-card" key={category} onClick={() => { setSelectedCategory(category); document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' }); }}>
                <span className="category-number">0{index + 1}</span>
                <span className="category-title">{category}</span>
                <span className="category-arrow">↗</span>
              </button>
            ))}
          </div>
        </section>

        <section className="shop section-shell" id="shop">
          <div className="section-heading shop-heading">
            <div><p className="eyebrow">THE XARNN ROTATION</p><h2>Pieces to <em>move in.</em></h2></div>
            <span className="catalog-count">{filtered.length.toString().padStart(2, '0')} pieces</span>
          </div>
          <div className="filters" aria-label="Product filters">
            {['All', 'Tops', 'Bottoms', 'Outerwear', 'Sets'].map((category) => (
              <button className={selectedCategory === category ? 'filter active' : 'filter'} key={category} onClick={() => setSelectedCategory(category)}>{category}</button>
            ))}
          </div>
          <div className="product-grid">
            {filtered.map((product) => (
              <article className="product-card" key={product.id}>
                <button className="product-photo" onClick={() => setQuickView(product)} aria-label={`Quick view ${product.name}`}>
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {product.tag && <span className="product-tag">{product.tag}</span>}
                  <span className="quick-label">Quick view</span>
                </button>
                <div className="product-meta">
                  <div><h3>{product.name}</h3><p>{product.category} · {product.color}</p></div>
                  <strong>{money(product.price)}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story section-shell" id="about">
          <p className="eyebrow light">ACCRA, GHANA / EST. 2026</p>
          <div>
            <h2>More than clothing.<br /><em>A way of moving.</em></h2>
            <p>XARNN creates considered everyday pieces for people who refuse to stand still. Designed in Ghana, our fits balance expressive detail with practical comfort—built for the heat, the city, and every place between.</p>
            <a className="text-link" href="#newsletter">Discover our story →</a>
          </div>
        </section>

        <section className="newsletter section-shell" id="newsletter">
          <p className="eyebrow">PRIVATE ACCESS</p>
          <h2>Be first to the next <em>drop.</em></h2>
          <form onSubmit={(event) => event.preventEvent?.()}> 
            <input type="email" placeholder="Email address" aria-label="Email address" required />
            <button type="submit" aria-label="Subscribe">→</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <a className="wordmark footer-mark" href="#home">XARNN<span>®</span></a>
        <p>Built Different. Born Different.</p>
        <div className="footer-links"><a href="#shop">Shop</a><a href="#about">Story</a><a href="#newsletter">Newsletter</a></div>
        <p className="copyright">© 2026 XARNN</p>
      </footer>

      <div className={cartOpen ? 'scrim show' : 'scrim'} onClick={() => setCartOpen(false)} />
      <aside className={cartOpen ? 'cart-drawer open' : 'cart-drawer'} aria-hidden={!cartOpen}>
        <div className="drawer-head"><div><p className="eyebrow">YOUR ROTATION</p><h2>Your bag <span>({cartCount})</span></h2></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close bag">×</button></div>
        <div className="cart-scroll">
          {cart.length === 0 ? <div className="empty-bag"><p>Your bag is ready for a new piece.</p><button className="button button-dark" onClick={() => setCartOpen(false)}>Continue shopping</button></div> : cart.map((item) => (
            <div className="cart-line" key={item.product.id}>
              <img src={item.product.image} alt="" />
              <div><h3>{item.product.name}</h3><p>{item.product.color} · M</p><strong>{money(item.product.price)}</strong><div className="quantity"><button onClick={() => updateQuantity(item.product.id, -1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.product.id, 1)} aria-label="Increase quantity">+</button></div></div>
            </div>
          ))}
          {cart.length > 0 && <div className="delivery-form"><h3>Delivery details</h3><label>Fulfilment<select><option>Local delivery</option><option>Pickup — Accra</option><option>Pickup — Techiman</option><option>Standard shipping</option></select></label><label>Phone<input placeholder="055 000 0000" /></label><label>Address / pickup note<textarea placeholder="Area, landmark or pickup details" /></label></div>}
        </div>
        {cart.length > 0 && <div className="cart-foot"><div className="subtotal"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><button className="button button-dark checkout-button">Review order →</button><p>Delivery calculated at checkout</p></div>}
      </aside>

      {quickView && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setQuickView(null); }}><div className="quick-modal" role="dialog" aria-modal="true" aria-label={`Quick view ${quickView.name}`}><button className="close-button modal-x" onClick={() => setQuickView(null)} aria-label="Close quick view">×</button><img src={quickView.image} alt={quickView.name} /><div className="modal-info"><p className="eyebrow">{quickView.category}</p><h2>{quickView.name}</h2><strong>{money(quickView.price)}</strong><p className="description">A relaxed statement with a clean silhouette, considered texture, and effortless movement.</p><div className="sizes">{['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => <button key={size}>{size}</button>)}</div><button className="button button-dark" onClick={() => { addToCart(quickView); setQuickView(null); setCartOpen(true); }}>Add to bag</button></div></div></div>}
    </>
  );
}
