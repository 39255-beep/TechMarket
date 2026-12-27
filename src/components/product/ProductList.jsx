import { memo } from 'react';
import ProductCard from './ProductCard.jsx';

function ProductList({ products, favoriteIds, onAddToCart, onToggleFavorite }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onAddToCart={onAddToCart}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default memo(ProductList);
