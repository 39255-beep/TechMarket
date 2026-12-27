import { Route, Routes } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import HomePage from '../pages/Home/HomePage.jsx';
import ProductsPage from '../pages/Products/ProductsPage.jsx';
import ProductDetailsPage from '../pages/ProductDetails/ProductDetailsPage.jsx';
import FavoritesPage from '../pages/Favorites/FavoritesPage.jsx';
import CartPage from '../pages/Cart/CartPage.jsx';
import CheckoutPage from '../pages/Checkout/CheckoutPage.jsx';
import ProfileLayout from '../pages/Profile/ProfileLayout.jsx';
import ProfileInfo from '../pages/Profile/ProfileInfo.jsx';
import ProfileOrders from '../pages/Profile/ProfileOrders.jsx';
import ProfileSettings from '../pages/Profile/ProfileSettings.jsx';
import LoginPage from '../pages/Login/LoginPage.jsx';
import RegisterPage from '../pages/Register/RegisterPage.jsx';
import NotFoundPage from '../pages/NotFound/NotFoundPage.jsx';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:id" element={<ProductDetailsPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route
          path="checkout"
          element={
            <ProtectedRoute>
              <CheckoutPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="profile"
          element={
            <ProtectedRoute>
              <ProfileLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<ProfileInfo />} />
          <Route path="orders" element={<ProfileOrders />} />
          <Route path="settings" element={<ProfileSettings />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
