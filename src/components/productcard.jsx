// src/components/ProductCard.jsx
function ProductCard({ name, price, img }) {
  return (
    <div className="product-card">
      <img src={img} alt={name} />
      <h4>{name}</h4>
      <p>{price}</p>
    </div>
  );
}

export default ProductCard;
