import ProductCard from "./ProductCard.jsx";
import StateMessage from "./StateMessage.jsx";

export default function ProductList({
  products,
  emptyTitle = "Ничего не найдено",
  emptyText,
  children
}) {
  if (!products || products.length === 0) {
    return (
      <StateMessage title={emptyTitle} text={emptyText}>
        {children}
      </StateMessage>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
