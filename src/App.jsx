import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Cart from './components/cart/Cart';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import CartProvider from './components/store/CartProvider';
import { getProductBySlug } from './data/products';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import ProductDetails from './pages/ProductDetails';
import Shop from './components/core/Shop';

const AppLayout = () => {
  const [cartIsShown, setCartIsShown] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname === '/') {
      document.title = 'Weekend Cakes | Cakes for gathering';
      return;
    }

    if (pathname === '/order' || pathname === '/contact') {
      document.title = 'Request an order | Weekend Cakes';
      return;
    }

    if (pathname.startsWith('/cakes/')) {
      const product = getProductBySlug(pathname.slice('/cakes/'.length));
      document.title = product
        ? `${product.name} | Weekend Cakes`
        : 'Page not found | Weekend Cakes';
      return;
    }

    document.title = 'Page not found | Weekend Cakes';
  }, [pathname]);

  return (
    <>
      {cartIsShown && <Cart onClose={() => setCartIsShown(false)} />}
      <Header onShowCart={() => setCartIsShown(true)} />
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/cakes/:slug" element={<ProductDetails />} />
        <Route path="/order" element={<Contact />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppLayout />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
