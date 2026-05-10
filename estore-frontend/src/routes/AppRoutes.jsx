import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import ProtectedRoute from '../components/ProtectedRoute';

import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Cart from '../pages/Cart';
import Confirmation from '../pages/Confirmation';
import NotFound from '../pages/NotFound';

// Pages membre 2
import Catalogue from '../pages/Catalogue';
import ProductDetail from '../pages/ProductDetail';
import Orders from '../pages/Orders';
import Profile from '../pages/Profile';

export default function AppRoutes() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <Routes>
            {/* Publiques */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/product/:id" element={<ProductDetail />} />

            {/* Protégées */}
            <Route path="/cart" element={
              <ProtectedRoute><Cart /></ProtectedRoute>
            } />
            <Route path="/confirmation" element={
              <ProtectedRoute><Confirmation /></ProtectedRoute>
            } />
            <Route path="/orders" element={
              <ProtectedRoute><Orders /></ProtectedRoute>
            } />
            <Route path="/profile/:userId" element={
              <ProtectedRoute><Profile /></ProtectedRoute>
            } />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}