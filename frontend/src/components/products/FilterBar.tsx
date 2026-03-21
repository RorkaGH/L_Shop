import React from 'react';

export interface FilterParams {
  search: string;
  sort: 'price_asc' | 'price_desc' | '';
  category: string;
  available: string;
}

interface FilterBarProps {
  filters: FilterParams;
  categories: string[];
  onChange: (filters: FilterParams) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ filters, categories, onChange }) => (
  <div className="filter-bar">
    <input
      type="text"
      placeholder="Поиск по названию или описанию..."
      value={filters.search}
      onChange={(e) => onChange({ ...filters, search: e.target.value })}
      className="filter-bar__search"
    />
    <select
      value={filters.category}
      onChange={(e) => onChange({ ...filters, category: e.target.value })}
      className="filter-bar__select"
    >
      <option value="">Все категории</option>
      {categories.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>
    <select
      value={filters.available}
      onChange={(e) => onChange({ ...filters, available: e.target.value })}
      className="filter-bar__select"
    >
      <option value="">Все товары</option>
      <option value="true">В наличии</option>
      <option value="false">Нет в наличии</option>
    </select>
    <select
      value={filters.sort}
      onChange={(e) => onChange({ ...filters, sort: e.target.value as FilterParams['sort'] })}
      className="filter-bar__select"
    >
      <option value="">Сортировка</option>
      <option value="price_asc">Цена: по возрастанию</option>
      <option value="price_desc">Цена: по убыванию</option>
    </select>
  </div>
);
