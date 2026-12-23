
import React from "react";
import "./App.css";

const products = [
  { name: "Turmeric Powder", desc: "Pure golden turmeric with rich aroma.", price: "Rs. 450", image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f5?w=700" },
  { name: "Red Chilli Powder", desc: "Bold colour and authentic spicy flavour.", price: "Rs. 550", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=700" },
  { name: "Black Pepper", desc: "Freshly sourced peppercorns.", price: "Rs. 650", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=700" },
  { name: "Cinnamon Sticks", desc: "Naturally sweet and aromatic cinnamon.", price: "Rs. 400", image: "https://images.unsplash.com/photo-1603905179139-d6f4f9b31e8c?w=700" }
];

function App() {
  return (
    <div className="website">
      <div className="announcement">
        AUTHENTIC FLAVOUR. PURE QUALITY. NATURALLY GOOD.
      </div>

      <nav className="navbar">
        <a className="logo" href="#">IDDUKI<span>SPICES</span></a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Our Spices</a>
          <a href="#about">Our Story</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#products" className="nav-button">Explore Products ↗</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">THE ART OF AUTHENTIC FLAVOUR</p>
          <h1>Nature's Finest.<br /><i>Flavour's Finest.</i></h1>
          <p className="hero-text">
            Discover the richness of nature with carefully sourced,
            aromatic spices that bring every meal to life.
          </p>
          <div className="hero-buttons">
            <a href="#products" className="primary-btn">Discover Our Spices ↗</a>
            <a href="#about" className="secondary-btn">Our Story</a>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1200"
            alt="Colourful aromatic spices"
          />
          <div className="image-label">PURE NATURE · PURE FLAVOUR</div>
        </div>
      </section>

      <section className="trust-strip">
        <div><strong>100%</strong><span>Natural Ingredients</span></div>
        <div><strong>01</strong><span>Authentic Flavour</span></div>
        <div><strong>FRESH</strong><span>Carefully Selected</span></div>
        <div><strong>PURE</strong><span>Quality You Trust</span></div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <p className="eyebrow">EXPLORE OUR COLLECTION</p>
          <h2>Spices that tell <i>a story.</i></h2>
          <p>Bring authentic aromas and unforgettable flavours into your kitchen.</p>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={index}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span>PREMIUM</span>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.desc}</p>
                <div className="product-bottom">
                  <strong>{product.price}</strong>
                  <a href="#contact">Enquire ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=1000"
            alt="Natural spices and ingredients"
          />
        </div>
        <div className="about-content">
          <p className="eyebrow">OUR PHILOSOPHY</p>
          <h2>Good food begins with <i>good spices.</i></h2>
          <p>
            At Idduki Spices, we believe every ingredient has a story.
            Our passion is bringing nature's finest aromas and authentic
            flavours to kitchens everywhere.
          </p>
          <a href="#contact" className="primary-btn">Discover Our Story ↗</a>
        </div>
      </section>

      <section className="promise-section">
        <p className="eyebrow">THE IDDUKI PROMISE</p>
        <h2>Simple ingredients. <i>Exceptional flavour.</i></h2>
        <div className="promise-grid">
          <div><span>01</span><h3>Natural Selection</h3><p>Carefully selected ingredients for quality and flavour.</p></div>
          <div><span>02</span><h3>Rich Aroma</h3><p>Spices that bring depth and character to your cooking.</p></div>
          <div><span>03</span><h3>Quality First</h3><p>We put quality and care at the heart of every product.</p></div>
        </div>
      </section>

      <section className="quote-section">
        <p className="eyebrow">A LITTLE MORE FLAVOUR</p>
        <h2>"The secret to memorable food is in the <i>spices.</i>"</h2>
      </section>

      <footer id="contact">
        <div>
          <a className="logo footer-logo" href="#">IDDUKI<span>SPICES</span></a>
          <p>Bringing nature's finest flavours to your kitchen.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#products">Our Products</a>
          <a href="#about">Our Story</a>
        </div>
        <div>
          <h3>Get in Touch</h3>
          <a href="mailto:info@iddukispices.com">Email Us</a>
          <a href="#contact">Customer Support</a>
        </div>
        <div className="copyright">
          © 2026 Idduki Spices. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
