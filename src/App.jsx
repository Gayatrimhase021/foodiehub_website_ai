import { useState } from "react";
import { Link, NavLink, Route, Routes, useSearchParams } from "react-router-dom";
import {
  ArrowDown, ArrowLeft, ArrowRight, Check, Clock3, Facebook, Heart,
  Instagram, MapPin, Menu as MenuIcon, Minus, Plus, Search, ShoppingBag,
  Star, Trash2, Truck, X,
} from "lucide-react";
import { categories, foods, imageUrl } from "./data.js";
import { useCart } from "./CartContext.jsx";
import React from "react";

const money = (amount) => `$${amount.toFixed(2)}`;

function Header() {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header">
      <div className="nav-wrap container">
        <Link to="/" className="brand" onClick={closeMenu}><span className="brand-mark">f.</span><span>foodie<span className="brand-orange">hub</span></span></Link>
        <button className="mobile-menu-toggle icon-button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <MenuIcon />}</button>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/menu" onClick={closeMenu}>Our menu</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About us</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
          <div className="mobile-nav-actions"><NavLink to="/login" onClick={closeMenu}>Log in</NavLink><NavLink to="/signup" className="button button-primary" onClick={closeMenu}>Sign up</NavLink></div>
        </nav>
        <div className="nav-actions">
          <NavLink className="nav-login" to="/login">Log in</NavLink>
          <Link className="button button-primary nav-signup" to="/signup">Sign up <ArrowRight size={15} /></Link>
          <Link className="cart-button" to="/cart" aria-label={`Shopping cart, ${itemCount} items`}><ShoppingBag size={19} /><span>Cart</span>{itemCount > 0 && <b>{itemCount}</b>}</Link>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-main">
      <div className="footer-brand"><Link to="/" className="brand"><span className="brand-mark">f.</span><span>foodie<span className="brand-orange">hub</span></span></Link><p>Good food, good mood.<br />The best of your neighborhood, delivered.</p><div className="social-links"><a href="https://instagram.com" aria-label="Instagram"><Instagram size={17} /></a><a href="https://facebook.com" aria-label="Facebook"><Facebook size={17} /></a></div></div>
      <div><h4>Explore</h4><Link to="/menu">Our menu</Link><Link to="/about">Our story</Link><Link to="/contact">Contact us</Link></div>
      <div><h4>Get in touch</h4><p>hello@foodiehub.com</p><p>(555) 234-5678</p><p>Freshly made, always.</p></div>
      <div className="footer-news"><h4>Get the good stuff</h4><p>New dishes, tasty deals. Straight to your inbox.</p><form onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); window.alert("You're on the list! Watch your inbox for something delicious."); }}><input type="email" placeholder="Your email address" aria-label="Your email address" required /><button aria-label="Subscribe"><ArrowRight size={18} /></button></form></div>
    </div>
    <div className="footer-bottom"><span>© 2025 FoodieHub. Made with a little extra love.</span><span>Privacy · Terms</span></div>
  </div></footer>;
}

function FoodCard({ food }) {
  const { addItem, items } = useCart();
  const cartItem = items.find((item) => item.id === food.id);
  return <article className="food-card">
    <div className="food-image-wrap"><img src={imageUrl(food.image, 600)} alt={food.name} loading="lazy" />{food.tag && <span className="food-tag">{food.tag}</span>}<button type="button" className="favorite-button" aria-label={`Save ${food.name}`} onClick={(event) => event.currentTarget.classList.toggle("is-favorite")}><Heart size={17} /></button></div>
    <div className="food-card-content"><div className="food-title-row"><h3>{food.name}</h3><span className="food-price">{money(food.price)}</span></div><p>{food.description}</p><div className="food-card-meta"><span className="rating"><Star size={14} fill="currentColor" /> {food.rating}</span><span className="meta-dot">·</span><span><Clock3 size={14} /> {food.time}</span><button className={`add-button ${cartItem ? "added" : ""}`} onClick={() => addItem(food)} aria-label={`Add ${food.name} to cart`}>{cartItem ? <><Check size={17} /><span>{cartItem.quantity}</span></> : <Plus size={18} />}</button></div></div>
  </article>;
}

function FoodGrid({ list }) {
  if (!list.length) return <div className="empty-search"><span>🍽️</span><h3>No dishes found just yet</h3><p>Try a different search or category.</p></div>;
  return <div className="food-grid">{list.map((food) => <FoodCard key={food.id} food={food} />)}</div>;
}

function SectionHeading({ eyebrow, title, copy, link, to = "/menu", centered = false }) {
  return <div className={`section-heading ${centered ? "centered" : ""}`}><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>{link && <Link to={to} className="text-link">{link}<ArrowRight size={16} /></Link>}</div>;
}

function Home() {
  const [search, setSearch] = useState("");
  return <>
    <section className="hero"><div className="container hero-layout">
      <div className="hero-copy"><span className="hero-kicker"><span className="kicker-spark">✳</span> YOUR NEW FAVORITE FOOD SPOT</span><h1>Delicious Food,<br />Delivered To <span>Your Door.</span></h1><p>Big flavors, local favorites, and little moments of joy — all brought right to you.</p>
        <form className="hero-search" onSubmit={(event) => { event.preventDefault(); window.location.href = `/menu${search ? `?search=${encodeURIComponent(search)}` : ""}`; }}><Search size={20} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="What are you craving today?" aria-label="Search dishes" /><button className="button button-primary">Find food <ArrowRight size={16} /></button></form>
        <div className="hero-perks"><span><Check size={15} /> Free delivery over $30</span><span><Check size={15} /> Made fresh, always</span></div>
      </div>
      <div className="hero-art"><div className="hero-photo"><img src={imageUrl("photo-1513104890138-7c749659a591", 1100)} alt="Freshly baked pizza topped with basil and tomatoes" /><div className="photo-caption"><span className="caption-icon">✳</span><span><b>Made with love</b><small>Never just another meal</small></span></div></div><div className="hero-note"><span className="note-stars">★★★★★</span><b>4.9 / 5</b><small>from 2,400+ happy foodies</small></div><div className="decor-spark">✳</div><div className="decor-circle"></div></div>
    </div><div className="hero-bottom container"><span>YOUR TABLE IS WAITING</span><ArrowDown size={16} /></div></section>
    <section className="section categories-section container"><SectionHeading eyebrow="A LITTLE SOMETHING FOR EVERYONE" title="What are you in the mood for?" link="See full menu" /><div className="category-grid">{categories.map((category) => <Link key={category.name} to={`/menu?category=${encodeURIComponent(category.name)}`} className="category-card"><span className={`category-icon ${category.color}`}>{category.emoji}</span><span>{category.name}</span><ArrowRight size={15} /></Link>)}</div></section>
    <section className="section popular-section"><div className="container"><SectionHeading eyebrow="THE CROWD PLEASERS" title="The ones you keep coming back for" copy="A few local legends. A whole lot of flavor." link="Explore all dishes" /><FoodGrid list={foods.slice(0, 3)} /></div></section>
    <section className="offer-section container"><div className="offer-card"><div className="offer-content"><span className="eyebrow">A LITTLE SOMETHING ON US</span><h2>First bite?<br /><em>It's on us.</em></h2><p>Get 20% off your first order. Good food, better beginnings.</p><Link to="/menu" className="button button-dark">Find your favorite <ArrowRight size={16} /></Link><span className="offer-code">USE CODE <b>FIRSTBITE</b></span></div><div className="offer-image"><img src={imageUrl("photo-1565299624946-b28f40a0ae38", 900)} alt="A colorful fresh pizza, ready to share" /><span className="discount-sticker">20%<small>OFF</small></span></div></div></section>
    <section className="section testimonials-section container"><SectionHeading eyebrow="DON'T JUST TAKE OUR WORD FOR IT" title="Food that makes people happy." centered /><div className="testimonial-grid">{[
      { quote: "The truffle mushroom pizza is unreal. It arrived piping hot, and honestly disappeared in about four minutes.", name: "Mia R.", detail: "Pizza enthusiast · Local regular", emoji: "🍕" },
      { quote: "Finally, a place that gets delivery right. Fresh, thoughtful, and the kind of food you look forward to all day.", name: "Jordan K.", detail: "Verified foodie · 12 orders", emoji: "💛" },
      { quote: "That butter chicken bowl tastes like a Sunday dinner. My new weeknight comfort-food ritual.", name: "Sam P.", detail: "Home cook · Curry lover", emoji: "🍛" },
    ].map((review) => <article className="testimonial-card" key={review.name}><div className="review-stars">★★★★★</div><p>“{review.quote}”</p><div className="review-author"><span className="review-emoji">{review.emoji}</span><span><b>{review.name}</b><small>{review.detail}</small></span><Check size={16} className="verified-icon" /></div></article>)}</div></section>
    <section className="cta-strip"><div className="container cta-inner"><div><span className="eyebrow">GOOD FOOD IS CLOSER THAN YOU THINK</span><h2>Hungry yet?</h2></div><Link to="/menu" className="button button-primary">Let's find your next favorite <ArrowRight size={17} /></Link></div></section>
  </>;
}

function Menu() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const activeCategory = params.get("category") || "All";
  const filtered = foods.filter((food) =>
    (activeCategory === "All" || food.category === activeCategory)
    && `${food.name} ${food.description} ${food.category}`.toLowerCase().includes(search.toLowerCase()),
  );
  const pickCategory = (category) => {
    const next = new URLSearchParams(params);
    if (category === "All") next.delete("category");
    else next.set("category", category);
    setParams(next);
  };
  return <main className="page-main container menu-page"><div className="page-intro"><span className="eyebrow">A MENU MADE FOR CRAVINGS</span><h1>Find your <em>happy place.</em></h1><p>From first bites to last little treats, there's something here for you.</p></div>
    <div className="menu-tools"><div className="menu-filters"><button className={`filter-pill ${activeCategory === "All" ? "active" : ""}`} onClick={() => pickCategory("All")}>Everything</button>{categories.map((category) => <button key={category.name} className={`filter-pill ${activeCategory === category.name ? "active" : ""}`} onClick={() => pickCategory(category.name)}>{category.emoji} {category.name}</button>)}</div><label className="menu-search"><Search size={18} /><input placeholder="Find a dish..." value={search} onChange={(event) => setSearch(event.target.value)} /><X size={15} className={search ? "clear-search" : "hide-icon"} onClick={() => setSearch("")} /></label></div>
    <div className="menu-results"><span>{filtered.length} delicious things to try</span>{search && <button onClick={() => setSearch("")}>Clear search <X size={14} /></button>}</div><FoodGrid list={filtered} />
  </main>;
}

function Cart() {
  const { items, subtotal, changeQuantity, removeItem } = useCart();
  const delivery = subtotal >= 30 || subtotal === 0 ? 0 : 3.5;
  const total = subtotal + delivery;
  return <main className="page-main container cart-page"><Link to="/menu" className="back-link"><ArrowLeft size={16} /> Back to menu</Link><div className="cart-heading"><span className="eyebrow">YOUR GOOD STUFF</span><h1>Your basket<span className="brand-orange">.</span></h1></div>
    {items.length === 0 ? <div className="empty-cart"><span className="empty-bag"><ShoppingBag size={30} /></span><h2>Your basket's feeling lonely.</h2><p>Let's fix that with something delicious.</p><Link to="/menu" className="button button-primary">Explore the menu <ArrowRight size={16} /></Link></div> : <div className="cart-layout"><div className="cart-items">{items.map((item) => <article className="cart-item" key={item.id}><img src={imageUrl(item.image, 280)} alt={item.name} /><div className="cart-item-info"><span className="eyebrow">{item.category}</span><h3>{item.name}</h3><p>{money(item.price)} each</p><div className="quantity-control"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => changeQuantity(item.id, -1)}><Minus size={15} /></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => changeQuantity(item.id, 1)}><Plus size={15} /></button></div></div><div className="cart-item-end"><b>{money(item.price * item.quantity)}</b><button className="remove-button" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={16} /> Remove</button></div></article>)}</div><aside className="order-summary"><h2>Order summary</h2><div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div><div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? <span className="free-label">Free</span> : money(delivery)}</span></div>{subtotal > 0 && subtotal < 30 && <p className="delivery-note">You're {money(30 - subtotal)} away from free delivery!</p>}<div className="summary-total"><b>Total</b><b>{money(total)}</b></div><Link to="/checkout" className="button button-primary checkout-button">Continue to checkout <ArrowRight size={17} /></Link><div className="secure-note"><Check size={14} /> Fast, secure checkout</div></aside></div>}
  </main>;
}

function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const delivery = subtotal >= 30 || subtotal === 0 ? 0 : 3.5;
  if (!items.length && !submitted) return <main className="page-main container empty-checkout"><h1>Nothing to check out just yet.</h1><Link to="/menu" className="button button-primary">Find something tasty</Link></main>;
  if (submitted) return <main className="page-main container success-page"><span className="success-check"><Check size={34} /></span><span className="eyebrow">ORDER RECEIVED</span><h1>Something delicious is on its way.</h1><p>Thanks for choosing local. Your order is being prepared with love.</p><Link to="/menu" className="button button-primary">Back to the menu <ArrowRight size={16} /></Link></main>;
  return <main className="page-main container checkout-page"><Link to="/cart" className="back-link"><ArrowLeft size={16} /> Back to basket</Link><div className="page-intro"><span className="eyebrow">ALMOST THE BEST PART</span><h1>Let's get it <em>to your door.</em></h1></div><div className="checkout-layout"><form className="checkout-form" onSubmit={(event) => { event.preventDefault(); clearCart(); setSubmitted(true); window.scrollTo(0, 0); }}><h2>Your details</h2><div className="form-grid"><label>First name<input name="firstName" autoComplete="given-name" required /></label><label>Last name<input name="lastName" autoComplete="family-name" required /></label></div><label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" required /></label><h2 className="address-heading">Delivery address</h2><label>Street address<input name="street" autoComplete="street-address" required /></label><div className="form-grid"><label>City<input name="city" autoComplete="address-level2" required /></label><label>ZIP code<input name="zip" autoComplete="postal-code" required /></label></div><label>Delivery notes <span className="optional">(optional)</span><textarea name="notes" rows="3" placeholder="Gate code, leave at the door..."></textarea></label><button className="button button-primary checkout-button">Place order · {money(subtotal + delivery)} <ArrowRight size={17} /></button><p className="checkout-disclaimer">Demo checkout — no payment will be collected.</p></form><aside className="order-summary"><h2>Your order</h2>{items.map((item) => <div className="checkout-item" key={item.id}><span>{item.quantity} × {item.name}</span><b>{money(item.price * item.quantity)}</b></div>)}<div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div><div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? "Free" : money(delivery)}</span></div><div className="summary-total"><b>Total</b><b>{money(subtotal + delivery)}</b></div></aside></div></main>;
}

function About() {
  return <main className="page-main container about-page"><div className="about-hero"><div><span className="eyebrow">A NEIGHBORHOOD KIND OF LOVE</span><h1>Good food brings us <em>together.</em></h1><p>We believe a great meal is more than what’s on the plate. It’s a little moment of joy, shared with the people you love — and we’re here to make it happen.</p><Link to="/menu" className="button button-primary">Meet your next meal <ArrowRight size={16} /></Link></div><img src={imageUrl("photo-1528605248644-14dd04022da1", 900)} alt="Friends sharing a meal around the table" /></div><section className="about-values"><div><span>01</span><h3>Made with care</h3><p>Every dish is made fresh by kitchens that care as much as you do.</p></div><div><span>02</span><h3>Rooted nearby</h3><p>We champion the local restaurants that make a neighborhood feel like home.</p></div><div><span>03</span><h3>Always a good time</h3><p>From first bite to last, we're all about making your day a bit more delicious.</p></div></section></main>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  return <main className="page-main container contact-page"><div className="page-intro"><span className="eyebrow">WE'RE ALL EARS (AND TASTE BUDS)</span><h1>Say <em>hello.</em></h1><p>Questions, kind words, or your next brilliant dish idea — we’re listening.</p></div><div className="contact-layout"><div className="contact-details"><div><span className="contact-icon"><MapPin size={20} /></span><h3>Come say hi</h3><p>42 Market Street<br />Brooklyn, NY 11211</p></div><div><span className="contact-icon"><Clock3 size={20} /></span><h3>We're around</h3><p>Every day, 11am – 10pm<br />Hungry hours included.</p></div><div><span className="contact-icon"><Truck size={20} /></span><h3>Need a hand?</h3><p>hello@foodiehub.com<br />(555) 234-5678</p></div></div><form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSent(true); event.currentTarget.reset(); }}><h2>{sent ? "Message received!" : "Drop us a note."}</h2><p>{sent ? "Thanks for saying hello. We'll get back to you soon." : "We read every message. Promise."}</p><label>Your name<input name="name" required /></label><label>Email address<input type="email" name="email" required /></label><label>What's on your mind?<textarea name="message" rows="5" required></textarea></label><button className="button button-primary">Send message <ArrowRight size={16} /></button></form></div></main>;
}

function AuthPage({ signup = false }) {
  const [done, setDone] = useState(false);
  return <main className="auth-page"><div className="auth-card"><Link to="/" className="brand"><span className="brand-mark">f.</span><span>foodie<span className="brand-orange">hub</span></span></Link>{done ? <div className="auth-success"><span className="success-check"><Check size={28} /></span><h1>{signup ? "You're on the list!" : "Welcome back!"}</h1><p>{signup ? "Your FoodieHub account is ready to go." : "You're signed in to your FoodieHub demo account."}</p><Link to="/menu" className="button button-primary">Find something delicious <ArrowRight size={16} /></Link></div> : <><span className="eyebrow">{signup ? "MAKE YOURSELF AT HOME" : "YOUR NEXT FAVORITE IS WAITING"}</span><h1>{signup ? "Join the table." : "Good to see you."}</h1><p>{signup ? "One account. A whole lot of good food." : "Sign in for your regulars and all the good stuff."}</p><form onSubmit={(event) => { event.preventDefault(); setDone(true); }} className="auth-form">{signup && <label>Your name<input name="name" autoComplete="name" required /></label>}<label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Password<input name="password" type="password" autoComplete={signup ? "new-password" : "current-password"} minLength="6" required /></label><button className="button button-primary">{signup ? "Create my account" : "Log in"} <ArrowRight size={16} /></button></form><div className="auth-switch">{signup ? "Already at the table?" : "New around here?"} <Link to={signup ? "/login" : "/signup"}>{signup ? "Log in" : "Create an account"}</Link></div><p className="checkout-disclaimer">Demo account — no data is sent to a server.</p></>}</div></main>;
}

function NotFound() {
  return <main className="page-main container not-found"><span>404 · THAT'S A SIDE DISH</span><h1>This page wandered<br /><em>off the menu.</em></h1><Link to="/" className="button button-primary">Back to the good stuff <ArrowRight size={16} /></Link></main>;
}

export default function App() {
  return <><Header /><Routes><Route path="/" element={<Home />} /><Route path="/menu" element={<Menu />} /><Route path="/cart" element={<Cart />} /><Route path="/checkout" element={<Checkout />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} /><Route path="/login" element={<AuthPage />} /><Route path="/signup" element={<AuthPage signup />} /><Route path="*" element={<NotFound />} /></Routes><Footer /></>;
}
