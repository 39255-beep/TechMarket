export const CATEGORIES = {
  laptops: 'Ноутбуки',
  phones: 'Смартфоны',
  headphones: 'Аудио',
  watches: 'Часы',
  tablets: 'Планшеты',
};

export const SORT_OPTIONS = [
  { value: '', label: 'По умолчанию' },
  { value: 'price-asc', label: 'Сначала дешёвые' },
  { value: 'price-desc', label: 'Сначала дорогие' },
  { value: 'rating', label: 'По рейтингу' },
];

export const CITIES = ['Алматы', 'Астана', 'Шымкент', 'Караганда', 'Актобе', 'Павлодар'];

export const PAYMENT_OPTIONS = [
  { value: 'card', label: 'Картой онлайн' },
  { value: 'card-on-delivery', label: 'Картой при получении' },
  { value: 'cash', label: 'Наличными при получении' },
];

export const DELIVERY_LABELS = {
  courier: 'Курьером',
  pickup: 'Самовывоз',
};

export function getPaymentLabel(value) {
  const option = PAYMENT_OPTIONS.find((item) => item.value === value);
  return option ? option.label : '—';
}

export function formatPrice(price) {
  return Math.round(price).toLocaleString('ru-RU') + ' ₸';
}

export function filterProducts(products, { search, category, sort }) {
  let result = products;

  if (search.trim() !== '') {
    const text = search.trim().toLowerCase();
    result = result.filter((product) => product.title.toLowerCase().includes(text));
  }

  if (category) {
    result = result.filter((product) => product.category === category);
  }

  if (sort === 'price-asc') {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    result = [...result].sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    result = [...result].sort((a, b) => b.rating - a.rating);
  }

  return result;
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 12;
}
