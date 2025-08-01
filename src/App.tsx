import React, { useState } from 'react';
import { Header } from './components/Header';
import { ProductList } from './components/ProductList';
import { ShoppingCart } from './components/ShoppingCart';
import { Checkout } from './components/Checkout';
import { Login } from './components/Login';
import { OrderHistory } from './components/OrderHistory';
import { OrderSuccess } from './components/OrderSuccess';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';

type View = 'products' | 'cart' | 'checkout' | 'login' | 'orders' | 'order-success';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('products');
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useAuth();

  const handleViewChange = (view: View) => {
    // Redirect to login if user is not authenticated for protected routes
    if ((view === 'checkout' || view === 'orders') && !user) {
      setCurrentView('login');
      return;
    }
    setCurrentView(view);
  };

  const handleLoginSuccess = () => {
    setCurrentView('products');
  };

  const handleCheckout = () => {
    if (!user) {
      setCurrentView('login');
      return;
    }
    setCurrentView('checkout');
  };

  const handleOrderSuccess = () => {
    setCurrentView('order-success');
  };

  const handleBackToCart = () => {
    setCurrentView('cart');
  };

  const handleContinueShopping = () => {
    setCurrentView('products');
  };

  const handleViewOrders = () => {
    setCurrentView('orders');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'products':
        return <ProductList searchQuery={searchQuery} />;
      case 'cart':
        return <ShoppingCart onCheckout={handleCheckout} />;
      case 'checkout':
        return (
          <Checkout
            onBack={handleBackToCart}
            onSuccess={handleOrderSuccess}
          />
        );
      case 'login':
        return <Login onSuccess={handleLoginSuccess} />;
      case 'orders':
        return <OrderHistory />;
      case 'order-success':
        return (
          <OrderSuccess
            onContinueShopping={handleContinueShopping}
            onViewOrders={handleViewOrders}
          />
        );
      default:
        return <ProductList searchQuery={searchQuery} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentView={currentView}
        onViewChange={handleViewChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main>{renderCurrentView()}</main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;