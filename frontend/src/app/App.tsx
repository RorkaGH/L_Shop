import React from 'react';
import { Route, Routes } from 'react-router-dom';

import { Header } from '@components/layout/Header';
import { HomePage } from '@pages/HomePage';
import { AuthPage } from '@pages/AuthPage';
import { BasketPage } from '@pages/BasketPage';
import { DeliveryPage } from '@pages/DeliveryPage';

export const App: React.FC = () => (
  <div className="app">
    <Header />
    <main className="app__main">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/basket" element={<BasketPage />} />
        <Route path="/delivery" element={<DeliveryPage />} />
      </Routes>
    </main>
  </div>
);

