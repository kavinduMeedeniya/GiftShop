import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import axios from 'axios';
import '../cssfiles/Shop.css';
import ShopDet from '../customcomponent/ShopDet';

function Shop() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    setSearchParams({ category, search }, { replace: true });
    
    const fetchTimer = setTimeout(() => {
      axios.get(`http://localhost:5000/api/products`, {
        params: { category, search }
      })
        .then(res => {
          setProducts(res.data);
          setIsLoading(false);
        })
        .catch(err => {
          console.error('Error fetching products:', err);
          setIsLoading(false);
        });
    }, 300); // Small delay for better UX

    return () => clearTimeout(fetchTimer);
  }, [category, search, setSearchParams]);

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div className="shop-container">
      <header className="shop-header">
        <h1 className="shop-title">OUR COLLECTION</h1>
        <p className="shop-subtitle">Explore our handpicked range of elegant gifts and floral creations, crafted to make every moment special.</p>
      </header>

      <div className="shop-controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={handleSearchChange}
            className="search-input"
          />
          <span className="search-icon">⌕</span>
        </div>
        
        <div className="filter-container">
          <select 
            value={category} 
            onChange={handleCategoryChange}
            className="category-select"
          >
            <option value="">ALL CATEGORIES</option>
            <option value="gifts">GIFTS</option>
            <option value="flowers">FLOWERS</option>
          </select>
          <span className="filter-icon">▼</span>
        </div>
      </div>

      {isLoading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.length === 0 ? (
            <div className="no-products">
              <p>No products match your search criteria</p>
              <button 
                onClick={() => {
                  setSearch('');
                  setCategory('');
                }}
                className="reset-filters"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))
          )}
        </div>
      )}

      <ShopDet />

      <footer className="shop-footer">
        <p>Need help? Contact our customer service</p>
        <p>Free shipping on orders over LKR 10000</p>
      </footer>
    </div>
  );
}

export default Shop;