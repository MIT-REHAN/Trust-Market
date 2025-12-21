import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import SellerProfile from './pages/SellerProfile';
import TrustPage from './pages/TrustPage';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <main style={{ flex: 1, paddingBottom: '40px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/seller/:sellerId" element={<SellerProfile />} />
            <Route path="/cart" element={<div className="container"><h1>Cart Placeholder</h1></div>} />
            <Route path="/orders" element={<div className="container"><h1>Orders Placeholder</h1></div>} />
            <Route path="/trust-transparency" element={<TrustPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
