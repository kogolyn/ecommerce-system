import React, { useState, useEffect } from 'react';
import Product from './Product';
import './ProductList.css';

const ProductList = () => {
  const [products, setProducts] = useState([
    {
      _id: '1',
      name: 'Monstera Deliciosa',
      imageUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=250&h=200&fit=crop',
      price: 3500.00,
    },
    {
      _id: '2',
      name: 'Pink Rose Bouquet',
      imageUrl: 'https://images.unsplash.com/photo-1560790671-b76574585b14?w=250&h=200&fit=crop',
      price: 2550.00,
    },
    {
      _id: '3',
      name: 'Snake Plant',
      imageUrl: 'https://images.unsplash.com/photo-1593687834646-73564620a7a2?w=250&h=200&fit=crop',
      price: 2200.00,
    },
    {
      _id: '4',
      name: 'Fiddle Leaf Fig',
      imageUrl: 'https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=250&h=200&fit=crop',
      price: 4500.00,
    },
    {
      _id: '5',
      name: 'Tulip Arrangement',
      imageUrl: 'https://images.unsplash.com/photo-1520763185222-c2a34277ac6c?w=250&h=200&fit=crop',
      price: 3200.00,
    },
    {
      _id: '6',
      name: 'Spider Plant',
      imageUrl: 'https://images.unsplash.com/photo-1633522143259-26d222a351b7?w=250&h=200&fit=crop',
      price: 1800.00,
    },
    {
      _id: '7',
      name: 'Orchid',
      imageUrl: 'https://images.unsplash.com/photo-1519336056116-AC5233a03315?w=250&h=200&fit=crop',
      price: 4800.00,
    },
    {
      _id: '8',
      name: 'Sunflower Bouquet',
      imageUrl: 'https://images.unsplash.com/photo-1596851370945-39e4a7c8a017?w=250&h=200&fit=crop',
      price: 2800.00,
    },
    {
      _id: '9',
      name: 'ZZ Plant',
      imageUrl: 'https://images.unsplash.com/photo-1614555133883-1ab8739f7172?w=250&h=200&fit=crop',
      price: 2600.00,
    },
  ]);

  return (
    <div>
      <h2>Our Collection</h2>
      <div className="product-list">
        {products.map((product) => (
          <Product key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
