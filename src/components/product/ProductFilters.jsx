import Input from '../common/Input.jsx';
import Select from '../common/Select.jsx';
import { CATEGORIES, SORT_OPTIONS } from '../../utils/helpers.js';

const categoryOptions = [
  { value: '', label: 'Все категории' },
  ...Object.keys(CATEGORIES).map((key) => ({ value: key, label: CATEGORIES[key] })),
];

function ProductFilters({ search, onSearchChange, category, onCategoryChange, sort, onSortChange }) {
  return (
    <div className="filters">
      <Input
        className="filters-search"
        label="Поиск"
        type="search"
        placeholder="Название товара..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <Select
        label="Категория"
        options={categoryOptions}
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
      />
      <Select
        label="Сортировка"
        options={SORT_OPTIONS}
        value={sort}
        onChange={(event) => onSortChange(event.target.value)}
      />
    </div>
  );
}

export default ProductFilters;
