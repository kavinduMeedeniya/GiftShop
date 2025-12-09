import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Contact from './pages/Contact';
import About from './pages/About';
import OrderConfirmation from './pages/OrderConfirmation';
import Admin from './pages/Admin';
import ErrorBoundary from './components/ErrorBoundary'; // Add ErrorBoundary import
import RotatingLine from './customcomponent/RotatingLine';

function App() {
  return (
    <Router>
      <RotatingLine />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/admin" element={
          <ErrorBoundary>
            <Admin />
          </ErrorBoundary>
        } />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;