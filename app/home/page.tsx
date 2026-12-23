
const products = [
  {
    name: "Golden Turmeric",
    category: "PURE & NATURAL",
    price: "Rs. 450",
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f5?w=800",
  },
  {
    name: "Red Chilli Powder",
    category: "RICH & SPICY",
    price: "Rs. 550",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800",
  },
  {
    name: "Black Pepper",
    category: "FRESHLY SOURCED",
    price: "Rs. 650",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800",
  },
  {
    name: "Premium Cinnamon",
    category: "NATURAL AROMA",
    price: "Rs. 400",
    image: "https://images.unsplash.com/photo-1603905179139-d6f4f9b31e8c?w=800",
  },
];

export default function Home() {
  return (
    <main className="website">
      <div className="announcement">
        AUTHENTIC FLAVOUR · PURE QUALITY · NATURALLY GOOD
      </div>

      <nav className="navbar">
        <a href="/home" className="logo">
          IDDUKI<span>SPICES</span>
        </a>

        <div className="navLinks">
          <a href="#home">Home</a>
          <a href="#products">Our Spices</a>
          <a href="#about">Our Story</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#products" className="navButton">
          Explore Collection ↗
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="heroContent">
          <p className="eyebrow">THE ART OF AUTHENTIC FLAVOUR</p>

          <h1>
            Nature's Finest.
            <br />
            <i>Flavour's Finest.</i>
          </h1>

          <p className="heroDescription">
            Discover the richness of nature through carefully
            selected spices that transform everyday cooking
            into extraordinary experiences.
          </p>

          <div className="heroButtons">
            <a href="#products" className="primaryButton">
              Discover Our Spices ↗
            </a>
            <a href="#about" className="textButton">
              Our Story
            </a>
          </div>
        </div>

        <div className="heroImage">
          <img
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1200"
            alt="Colourful aromatic spices"
          />
          <div className="imageLabel">
            PURE NATURE · PURE FLAVOUR
          </div>
        </div>
      </section>

      <section className="trustStrip">
        <div>
          <h3>100%</h3>
          <p>Natural Ingredients</p>
        </div>
        <div>
          <h3>PURE</h3>
          <p>Quality Selection</p>
        </div>
        <div>
          <h3>FRESH</h3>
          <p>Rich Aroma</p>
        </div>
        <div>
          <h3>AUTHENTIC</h3>
          <p>Traditional Flavour</p>
        </div>
      </section>

      <section className="productsSection" id="products">
        <div className="sectionHeading">
          <p className="eyebrow">EXPLORE OUR COLLECTION</p>
          <h2>
            Spices that tell <i>a story.</i>
          </h2>
          <p>
            Discover natural ingredients and authentic flavours
            for your kitchen.
          </p>
        </div>

        <div className="productGrid">
          {products.map((product) => (
            <article className="productCard" key={product.name}>
              <div className="productImage">
                <img src={product.image} alt={product.name} />
                <span>{product.category}</span>
              </div>

              <div className="productInfo">
                <h3>{product.name}</h3>

                <div className="productBottom">
                  <strong>{product.price}</strong>
                  <a href="#contact">Enquire ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="aboutSection" id="about">
        <div className="aboutImage">
          <img
            src="https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=1000"
            alt="Natural spices and ingredients"
          />
        </div>

        <div className="aboutContent">
          <p className="eyebrow">OUR PHILOSOPHY</p>

          <h2>
            Good food begins with <i>good spices.</i>
          </h2>

          <p>
            At Idduki Spices, we believe every ingredient has
            a story. Our passion is bringing the richness of
            natural aromas and authentic flavours into homes.
          </p>

          <a href="#contact" className="primaryButton">
            Discover Our Story ↗
          </a>
        </div>
      </section>

      <section className="promiseSection">
        <p className="eyebrow">THE IDDUKI PROMISE</p>

        <h2>
          Simple ingredients.
          <br />
          <i>Exceptional flavour.</i>
        </h2>

        <div className="promiseGrid">
          <div>
            <span>01</span>
            <h3>Natural Selection</h3>
            <p>Carefully selected ingredients for quality and flavour.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Rich Aroma</h3>
            <p>Bring depth and character to your everyday cooking.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Quality First</h3>
            <p>Quality and care at the heart of every product.</p>
          </div>
        </div>
      </section>

      <section className="quoteSection">
        <p className="eyebrow">A LITTLE MORE FLAVOUR</p>
        <h2>
          "The secret to memorable food is in the <i>spices.</i>"
        </h2>
      </section>

      <footer className="footer" id="contact">
        <div>
          <a href="/home" className="logo footerLogo">
            IDDUKI<span>SPICES</span>
          </a>
          <p>Bringing nature's finest flavours to your kitchen.</p>
        </div>

        <div>
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#products">Our Products</a>
          <a href="#about">Our Story</a>
        </div>

        <div>
          <h3>Contact</h3>
          <a href="mailto:info@iddukispices.com">Email Us</a>
          <a href="#contact">Customer Support</a>
        </div>

        <div className="copyright">
          © 2026 Idduki Spices. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
