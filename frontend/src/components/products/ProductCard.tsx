import React from 'react';

import type { Product } from '@types/product';

interface ProductCardProps {
  product: Product;
  onAddToBasket: (productId: string, quantity: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToBasket }) => {
  const [quantity, setQuantity] = React.useState<number>(1);

  const handleAddClick = () => {
    onAddToBasket(product.id, quantity);
  };

  return (
    <article className="product-card">
      <h3 data-title={product.title}>{product.title}</h3>
      <p>{product.description}</p>
      <div className="product-card__meta">
        <span data-price={product.price}>{product.price} ₽</span>
        <span>{product.available ? 'В наличии' : 'Нет в наличии'}</span>
      </div>
      <div className="product-card__actions">
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
        <button type="button" onClick={handleAddClick} disabled={!product.available}>
          В корзину
        </button>
      </div>
    </article>
  );
};

