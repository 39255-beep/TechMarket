import { useParams } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import Loader from '../../components/common/Loader.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import ProductDetails from '../../components/product/ProductDetails.jsx';
import useFetch from '../../hooks/useFetch.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { productUrl } from '../../services/api.js';

function ProductDetailsPage() {
  const { id } = useParams();
  const { data: product, loading, error } = useFetch(productUrl(id));
  const { addToCart } = useCart();
  const { favoriteIds, toggleFavorite } = useFavorites();

  let pageTitle = 'Товар';
  if (product) pageTitle = product.title;
  if (error) pageTitle = 'Товар не найден';
  useDocumentTitle(pageTitle);

  return (
    <>
      <Button variant="ghost" className="back-button" to="/products">
        ← В каталог
      </Button>

      {loading && <Loader />}

      {error && (
        <>
          <h1>Товар не найден</h1>
          <EmptyState message="Такого товара нет в каталоге" icon="🔍">
            <Button to="/products">Перейти в каталог</Button>
          </EmptyState>
        </>
      )}

      {!loading && !error && product && (
        <ProductDetails
          key={product.id}
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onAddToCart={addToCart}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </>
  );
}

export default ProductDetailsPage;
