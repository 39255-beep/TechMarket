import { useMemo } from 'react';
import Button from '../../components/common/Button.jsx';
import Loader from '../../components/common/Loader.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import ProductList from '../../components/product/ProductList.jsx';
import useFetch from '../../hooks/useFetch.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { PRODUCTS_URL } from '../../services/api.js';

function FavoritesPage() {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();
  const { data, loading, error, refetch } = useFetch(PRODUCTS_URL);

  useDocumentTitle('Избранное');

  const favorites = useMemo(() => {
    if (!data) return [];
    return data.filter((product) => favoriteIds.includes(product.id));
  }, [data, favoriteIds]);

  return (
    <>
      <h1>Избранное</h1>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && favorites.length === 0 && (
        <EmptyState message="В избранном пока пусто" icon="♡">
          <Button to="/products">Перейти в каталог</Button>
        </EmptyState>
      )}

      {!loading && !error && favorites.length > 0 && (
        <ProductList
          products={favorites}
          favoriteIds={favoriteIds}
          onAddToCart={addToCart}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </>
  );
}

export default FavoritesPage;
