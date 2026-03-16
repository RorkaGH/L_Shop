import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export const Header: React.FC = () => (
  <header className="header">
    <div className="header__inner">
      <Link to="/" className="header__logo">
        L_Shop
      </Link>
      <nav className="header__nav">
        <NavLink to="/" className="header__link">
          Главная
        </NavLink>
        <NavLink to="/basket" className="header__link">
          Корзина
        </NavLink>
        <NavLink to="/delivery" className="header__link">
          Доставка
        </NavLink>
        <NavLink to="/auth" className="header__link">
          Вход / Регистрация
        </NavLink>
      </nav>
    </div>
  </header>
);

