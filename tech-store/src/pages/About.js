function About() {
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
      </div>

      {/* ABOUT SECTION */}
      <section className="section">
        <h1>About TechZone</h1>
        <p className="section-subtitle">
          Learn more about our store and what we offer
        </p>

        <p>
          TechZone is a modern technology store that offers a wide range of
          products including smartphones, gaming laptops, and accessories.
          Our goal is to provide high-quality tech products at competitive
          prices while maintaining a clean and simple user experience.
        </p>
      </section>

      {/* MISSION */}
      <section className="section">
        <h2>Our Mission</h2>
        <p>
          Our mission is to make technology accessible and easy to explore
          for everyone. We focus on delivering the latest devices with a
          user-friendly website design that works across all devices.
        </p>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section">
        <h2>Why Choose Us?</h2>

        <div className="grid">
          <div className="card">
            <h3>💻 Latest Products</h3>
            <p>We offer the newest smartphones and gaming laptops.</p>
          </div>

          <div className="card">
            <h3>⚡ Fast Experience</h3>
            <p>Our website is designed to be fast and responsive.</p>
          </div>

          <div className="card">
            <h3>💰 Affordable Prices</h3>
            <p>We provide competitive pricing on all products.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;