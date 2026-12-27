import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import Loader from '../../components/common/Loader.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import ProductFilters from '../../components/product/ProductFilters.jsx';
import ProductList from '../../components/product/ProductList.jsx';
import useFetch from '../../hooks/useFetch.js';
import useDebounce from '../../hooks/useDebounce.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { PRODUCTS_URL } from '../../services/api.js';
import { CATEGORIES, filterProducts } from '../../utils/helpers.js';

function ProductsPage() {
  const { data, loading, error, refetch } = useFetch(PRODUCTS_URL);
  const { addToCart } = useCart();
  const { favoriteIds, toggleFavorite } = useFavorites();

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);

  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';

  useDocumentTitle(category ? `Каталог: ${CATEGORIES[category]}` : 'Каталог');

  function changeParam(key, value) {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearchParams(params);
  }

  function resetFilters() {
    setSearch('');
    setSearchParams({});
  }

  const products = useMemo(() => {
    if (!data) return [];
    return filterProducts(data, { search: debouncedSearch, category, sort });
  }, [data, debouncedSearch, category, sort]);

  return (
    <>
      <div className="page-head">
        <h1>Каталог</h1>
        {!loading && !error && <span className="muted">Найдено: {products.length}</span>}
      </div>

      <ProductFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={(value) => changeParam('category', value)}
        sort={sort}
        onSortChange={(value) => changeParam('sort', value)}
      />

      {loading && <Loader />}

      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && products.length === 0 && (
        <EmptyState message="Товары не найдены" icon="🔍">
          <Button variant="secondary" onClick={resetFilters}>
            Сбросить фильтры
          </Button>
        </EmptyState>
      )}

      {!loading && !error && products.length > 0 && (
        <ProductList
          products={products}
          favoriteIds={favoriteIds}
          onAddToCart={addToCart}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </>
  );
}

export default ProductsPage;
