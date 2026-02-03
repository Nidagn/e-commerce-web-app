function ProductCard({ name, price, imageUrl, category }) {
  return (
    <div className="product-card">
      <img src={imageUrl} alt={name} />
      <h3>{name}</h3>
      <p className="category">{category}</p>
      <p className="price">{price}</p>
    </div>
  );
}

export default ProductCard;
