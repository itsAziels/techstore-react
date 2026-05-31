import React from 'react';

function Products() {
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
        <h1>Latest Tech Deals</h1>
        <p>Phones, laptops, accessories — all in one place.</p>
      </div>

      {/* PHONES */}
      <section className="section" id="phones">
        <h2>Phones</h2>
        <div className="grid">
          <a className="card">
            <img src="/Images/s26 Ultra.png" alt="S26 Ultra" />
            <h3>Galaxy S26 Ultra</h3>
            <p>$1299</p>
          </a>

          <a className="card">
            <img src="/Images/iphone17.png" alt="iPhone 17" />
            <h3>iPhone 17 Pro Max</h3>
            <p>$1399</p>
          </a>
        </div>
      </section>

      {/* LAPTOPS */}
      <section className="section" id="laptops">
        <h2>Gaming laptops</h2>
        <div className="grid">
          <a className="card">
            <img src="/Images/asus tuf.png" alt="asus" />
            <h3>Asus tuf gaming F15</h3>
            <p>$1599</p>
          </a>

          <a className="card">
            <img src="/Images/asus rog.png" alt="rog" />
            <h3>ROG Strix G16</h3>
            <p>$1899</p>
          </a>

          <a className="card">
            <img src="/Images/asus tuf.png" alt="asus" />
            <h3>Asus Tuf Gaming F16</h3>
            <p>$1699</p>
          </a>
        </div>
      </section>

      {/* PCS */}
      <section className="section" id="pcs">
        <h2>Gaming PCs</h2>
        <div className="grid">
          <a className="card">
            <img src="/Images/Asus ROG G700 Desktop.png" alt="ROG PC" />
            <h3>ASUS ROG G700 Desktop</h3>
            <p>$1999</p>
          </a>

          <a className="card">
            <img src="/Images/ASUS TUF Gaming T500 Desktop (2025).png" alt="TUF PC" />
            <h3>ASUS TUF Gaming Desktop</h3>
            <p>$1299</p>
          </a>
        </div>
      </section>

      {/* MONITORS */}
      <section className="section" id="monitors">
        <h2>Monitors</h2>
        <div className="grid">
          <a className="card">
            <img src="/Images/Dell Alienware AW3423DWF 34 Curved Gaming Monitor.png" alt="Alienware" />
            <h3>Dell Alienware 34"</h3>
            <p>$799</p>
          </a>

          <a className="card">
            <img src="/Images/Asus ROG Strix OLED XG27AQDMES 27″ 2K 240Hz 0.03ms Gaming Monitor.png" alt="ROG Monitor" />
            <h3>ASUS ROG OLED 27"</h3>
            <p>$599</p>
          </a>
        </div>
      </section>

      {/* ACCESSORIES */}
      <section className="section" id="accessories">
        <h2>Accessories</h2>
        <div className="grid">
          <a className="card">
            <img src="/Images/Logitech G502 Wireless Gaming Mouse.png" alt="Mouse" />
            <h3>Logitech G502 Mouse</h3>
            <p>$79</p>
          </a>

          <a className="card">
            <img src="/Images/Logitech G733 Lightspeed RGB Wireless Gaming Headset.png" alt="Headset" />
            <h3>Logitech G733 Headset</h3>
            <p>$129</p>
          </a>
        </div>
      </section>
    </>
  );
}

export default Products;