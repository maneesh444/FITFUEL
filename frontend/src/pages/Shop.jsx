import React, { useEffect, useState } from 'react';
import api from '../api';
import { useCart } from '../context/CartContext';
import './Shop.css';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/api/products');
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  if (loading) {
    return <div className="loading">Loading Supplements...</div>;
  }

  return (
    <div className="shop-page animate-fade-in">
      <h1 className="page-title">SUPPLEMENT <span className="gradient-text">STORE</span></h1>
      
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card glass-panel">
            <div className="product-image-container">
              <img src={product.imageUrl} alt={product.name} className="product-image" />
              <span className="product-category">{product.category}</span>
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-desc">{product.description}</p>
              
              <div className="product-macros">
                <span title="Calories">🔥 {product.calories}</span>
                <span title="Protein">🥩 {product.protein}g</span>
                <span title="Carbs">🍚 {product.carbs}g</span>
              </div>

              <div className="product-footer">
                <span className="product-price">${product.price.toFixed(2)}</span>
                <button className="btn btn-primary" onClick={() => handleAddToCart(product)}>Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
