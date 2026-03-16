import React from 'react';

import { ProductCard } from '@components/products/ProductCard';
import { addToBasket } from '@api/basket.api';
import { getProducts } from '@api/products.api';
import type { Product } from '@types/product';

export const HomePage: React.FC = () => {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  const handleAddToBasket = async (productId: string, quantity: number) => {
    try {
      await addToBasket(productId, quantity);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
    }
  };

  return (
    <section className="page page--home">
      <h1>Каталог</h1>
      {loading && <p>Загрузка...</p>}
      {error && <p>{error}</p>}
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

