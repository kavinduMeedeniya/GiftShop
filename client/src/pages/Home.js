import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import axios from 'axios';
import RosoraAbout from '../customcomponent/RosoraAbout';
import FAQ from '../customcomponent/FAQ';
import ClientReviews from '../customcomponent/ClientReviews';
import RosoraGifts from '../customcomponent/RosoraGifts';
import Homepage from '../customcomponent/Homepage';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data.slice(0, 4)))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      
      <Homepage />
      <RosoraGifts />


      <h2 className='recent_topic'>Recent Additions</h2>
      <p className='recent_para'>Discover our newest creations — from fresh floral bouquets to handcrafted gift boxes, each thoughtfully designed to celebrate life’s special moments. Explore what’s just arrived and find your next perfect gift.</p>
      <div className="recent-products">
        {products.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
      <ClientReviews />
      <RosoraAbout />
      <FAQ />
    
      
    </div>
  );
}

export default Home;