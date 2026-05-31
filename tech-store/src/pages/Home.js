

function Home() {
  return (
    <>
      {/* HERO */}
      <div
        className="hero"
        style={{
          backgroundImage: "url(/Images/image1.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          padding: "120px 20px",
          textAlign: "center",
        }}
      >
        <h1>TechZone</h1>
        <p>Empowering your world through technology.</p>
        <a className="btn" href="/products">Shop Now</a>
      </div>

      {/* FEATURED PRODUCTS */}
      <section className="section">
        <h2>Featured Products</h2>

        <div className="grid">
          <a className="card" href="/products#phones">
            <img src="/Images/s26 Ultra.png" alt="S26 Ultra" />
            <h3>Galaxy S26 Ultra</h3>
            <p>$1299</p>
          </a>

          <a className="card" href="/products#phones">
            <img src="/Images/iphone17.png" alt="iPhone 17 Pro Max" />
            <h3>iPhone 17 Pro Max</h3>
            <p>$1399</p>
          </a>

          <a className="card" href="/products#laptops">
            <img src="/Images/asus tuf.png" alt="ASUS TUF" />
            <h3>ASUS TUF Gaming F15</h3>
            <p>$1599</p>
          </a>
        </div>

        <a className="btn" href="/products">View All Products</a>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <h2>Explore Our Products</h2>
        <p className="section-subtitle">
          Browse categories and find what you need
        </p>

        <div className="grid">
          <a className="card" href="/products#phones">📱 Phones</a>
          <a className="card" href="/products#laptops">💻 Laptops</a>
          <a className="card" href="/products#pcs">🖥️ PCs</a>
          <a className="card" href="/products#monitors">🖥️ Monitors</a>
          <a className="card" href="/products#accessories">🎧 Accessories</a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <h2>About TechStore</h2>
        <p>
          We sell the latest tech products including phones, laptops, and accessories at the best prices.
        </p>
      </section>

      {/* CONTACT INFO */}
      <section className="section">
        <h2>Contact Us</h2>

        <div className="grid">
          <div className="card">
            <h3>👤 Name</h3>
            <p>Charbel Kozal</p>
          </div>

          <div className="card">
            <h3>📧 Email</h3>
            <p>42330147@students.liu.edu.lb</p>
          </div>

          <div className="card">
            <h3>🎓 Project</h3>
            <p>CSCI390 Project</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-nav">
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

        <p>© 2026 TechStore. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Home;