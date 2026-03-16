import React from 'react';
import { Link } from 'react-router-dom';

import { getBasket, removeBasketItem, updateBasketItem } from '@api/basket.api';
import type { Basket } from '@api/basket.api';
import type { Product } from '@types/product';
import { getProducts } from '@api/products.api';

interface BasketItemView {
  productId: string;
  title: string;
  price: number;
  quantity: number;
}

export const BasketPage: React.FC = () => {
  const [items, setItems] = React.useState<BasketItemView[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const [basket, products] = await Promise.all<[Basket, Product[]]>([
          getBasket(),
          getProducts(),
        ]);
        const mapped: BasketItemView[] = basket.items
          .map((item) => {
            const product = products.find((p) => p.id === item.productId);
            if (!product) {
              return undefined;
            }
            return {
              productId: item.productId,
              title: product.title,
              price: product.price,
              quantity: item.quantity,
            };
          })
          .filter((v): v is BasketItemView => v !== undefined);
        setItems(mapped);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  const handleQuantityChange = async (productId: string, quantity: number) => {
    try {
      await updateBasketItem(productId, quantity);
      setItems((prev) =>
        prev.map((item) =>
          item.productId === productId ? { ...item, quantity } : item,
        ),
      );
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
    }
  };

  const handleRemove = async (productId: string) => {
    try {
      await removeBasketItem(productId);
      setItems((prev) => prev.filter((item) => item.productId !== productId));
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
    }
  };

  return (
    <section className="page page--basket">
      <h1>Корзина</h1>
      {loading && <p>Загрузка...</p>}
      {error && <p>{error}</p>}
      <ul className="basket-list">
        {items.map((item) => (
          <li key={item.productId} className="basket-item">
            <span data-title="basket">{item.title}</span>
            <span data-price="basket">{item.price} ₽</span>
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) =>
                handleQuantityChange(item.productId, Number(e.target.value))
              }
            />
            <button type="button" onClick={() => handleRemove(item.productId)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
      {items.length > 0 && (
        <Link to="/delivery">
          <button type="button">Перейти к доставке</button>
        </Link>
      )}
    </section>
  );
};

