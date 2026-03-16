import React from 'react';
import { useNavigate } from 'react-router-dom';

import { createDelivery } from '@api/delivery.api';

export const DeliveryPage: React.FC = () => {
  const [form, setForm] = React.useState({
    address: '',
    phone: '',
    email: '',
    paymentMethod: '',
  });
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await createDelivery(form);
      navigate('/');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page page--delivery">
      <h1>Оформление доставки</h1>
      <form data-delivery className="delivery-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Адрес"
          value={form.address}
          onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
          required
        />
        <input
          type="tel"
          placeholder="Телефон"
          value={form.phone}
          onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          required
        />
        <input
          type="text"
          placeholder="Способ оплаты"
          value={form.paymentMethod}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, paymentMethod: e.target.value }))
          }
          required
        />
        {error && <p>{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Отправка...' : 'Подтвердить заказ'}
        </button>
      </form>
    </section>
  );
};

