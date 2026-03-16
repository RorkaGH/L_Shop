import React from 'react';

interface BasketItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
}

export const BasketPage: React.FC = () => {
  const [items] = React.useState<BasketItem[]>([]);

  return (
    <section className="page page--basket">
      <h1>Корзина</h1>
      <ul className="basket-list">
        {items.map((item) => (
          <li key={item.id} className="basket-item">
            <span data-title="basket">{item.title}</span>
            <span data-price="basket">{item.price} ₽</span>
            <span>{item.quantity} шт.</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

