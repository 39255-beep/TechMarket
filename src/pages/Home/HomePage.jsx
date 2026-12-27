import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import Loader from '../../components/common/Loader.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import ProductList from '../../components/product/ProductList.jsx';
import useFetch from '../../hooks/useFetch.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { PRODUCTS_URL } from '../../services/api.js';
import { CATEGORIES } from '../../utils/helpers.js';
import heroImage from '../../assets/hero.svg';
import laptopsIcon from '../../assets/categories/laptops.svg';
import phonesIcon from '../../assets/categories/phones.svg';
import headphonesIcon from '../../assets/categories/headphones.svg';
import watchesIcon from '../../assets/categories/watches.svg';
import tabletsIcon from '../../assets/categories/tablets.svg';

const categoryIcons = {
  laptops: laptopsIcon,
  phones: phonesIcon,
  headphones: headphonesIcon,
  watches: watchesIcon,
  tablets: tabletsIcon,
};

function HomePage() {
  const { data, loading, error, refetch } = useFetch(PRODUCTS_URL);
  const { addToCart } = useCart();
  const { favoriteIds, toggleFavorite } = useFavorites();

  useDocumentTitle('Главная');

  const hits = useMemo(() => {
    if (!data) return [];
    return [...data].sort((a, b) => b.rating - a.rating).slice(0, 4);
  }, [data]);

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Электроника для учёбы, работы и отдыха</h1>
          <p>Ноутбуки, смартфоны, аудио, часы и планшеты с доставкой по всему Казахстану.</p>
          <Button to="/products" size="large" className="hero-button">
            Перейти в каталог →
          </Button>
        </div>
        <img
          className="hero-image"
          src={heroImage}
          alt="Ноутбук, смартфон и наушники"
          width="400"
          height="300"
        />
      </section>

      <section aria-labelledby="categories-title">
        <h2 id="categories-title">Категории</h2>
        <div className="category-tiles">
          {Object.keys(CATEGORIES).map((key) => (
            <Link key={key} to={`/products?category=${key}`} className="tile">
              <img src={categoryIcons[key]} alt="" width="40" height="40" />
              {CATEGORIES[key]}
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="hits-title">
        <h2 id="hits-title">Хиты продаж</h2>
        {loading && <Loader />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}
        {!loading && !error && (
          <ProductList
            products={hits}
            favoriteIds={favoriteIds}
            onAddToCart={addToCart}
            onToggleFavorite={toggleFavorite}
          />
        )}
      </section>
    </>
  );
}

export default HomePage;
