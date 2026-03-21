import React from 'react';

import { FilterBar, type FilterParams } from '@components/products/FilterBar';
import { ProductCard } from '@components/products/ProductCard';
import { addToBasket } from '@api/basket.api';
import { getCategories, getProducts } from '@api/products.api';
import type { Product } from '@types/product';

const defaultFilters: FilterParams = {
  search: '',
  sort: '',
  category: '',
  available: '',
};

export const HomePage: React.FC = () => {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [categories, setCategories] = React.useState<string[]>([]);
  const [filters, setFilters] = React.useState<FilterParams>(defaultFilters);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);
  const [addSuccess, setAddSuccess] = React.useState<string | null>(null);

  React.useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const [productsData, categoriesData] = await Promise.all([
          getProducts({
            search: filters.search || undefined,
            sort: filters.sort || undefined,
            category: filters.category || undefined,
            available: filters.available || undefined,
          }),
          getCategories(),
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [filters.search, filters.sort, filters.category, filters.available]);

  const handleAddToBasket = async (productId: string, quantity: number) => {
    setAddSuccess(null);
    try {
      await addToBasket(productId, quantity);
      setAddSuccess('Добавлено в корзину');
      setTimeout(() => setAddSuccess(null), 2000);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <section className="page page--home">
      <h1>Каталог</h1>
      <FilterBar filters={filters} categories={categories} onChange={setFilters} />
      {loading && <p>Загрузка...</p>}
      {error && <p className="page__error">{error}</p>}
      {addSuccess && <p className="page__success">{addSuccess}</p>}
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToBasket={handleAddToBasket}
          />
        ))}
      </div>
      {!loading && products.length === 0 && (
        <p className="page__empty">Товары не найдены. Измените параметры поиска.</p>
      )}
    </section>
  );
};

