import React from 'react';

import { ProductCard } from '@components/products/ProductCard';
import type { Product } from '@types/product';

export const HomePage: React.FC = () => {
  // Пока заглушка, дальше подключите к API /products
  const [products] = React.useState<Product[]>([]);

  const handleAddToBasket = (productId: string, quantity: number) => {
    // здесь будет вызов API /basket
    // eslint-disable-next-line no-console
    console.log('add to basket', productId, quantity);
  };

  return (
    <section className="page page--home">
      <h1>Каталог</h1>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToBasket={handleAddToBasket}
          />
        ))}
      </div>
    </section>
  );
};

