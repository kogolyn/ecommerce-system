import React from 'react';
import './Product.css';

const Product = ({ product }) => {
  return (
    <div className="product">
      <img src={product.imageUrl} alt={product.name} />
      <h3>{product.name}</h3>
      <p>Kshs {product.price.toFixed(2)}</p>
    </div>
  );
};

export default Product;
