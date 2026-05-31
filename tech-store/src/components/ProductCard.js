function ProductCard({ name, price, image }) {
  return (
    <div className="card">
      <img src={image} alt={name} />

      <h3 style={{ marginTop: "10px" }}>{name}</h3>

      <p style={{ marginTop: "8px", fontWeight: "bold", color: "#4da3ff" }}>
        ${price}
      </p>

      <button
        style={{
          marginTop: "10px",
          padding: "8px 12px",
          border: "none",
          borderRadius: "6px",
          background: "#4da3ff",
          color: "white",
          cursor: "pointer"
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;