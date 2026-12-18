export default function SkeletonGrid({ count = 6 }) {
  return (
    <div className="product-grid" aria-hidden="true">
      {Array.from({ length: count }).map((item, index) => (
        <div key={index} className="skeleton skeleton-card" />
      ))}
    </div>
  );
}
