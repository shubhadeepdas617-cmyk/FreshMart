
function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <span>🛒</span>
        )}
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <h3>₹{product.price}</h3>

        <p className={product.quantity > 0 ? "in-stock" : "out-stock"}>
          {product.quantity > 0
            ? `${product.quantity} available`
            : "Out of stock"}
        </p>
      </div>
    </div>
  );
}

export default ProductCard;
