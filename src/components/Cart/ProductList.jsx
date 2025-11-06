import React, { useState } from 'react';

const ProductList = ({ FaShoppingCart }) => {
  const products = [
    { id: 1, name: 'Product 1', price: 20 },
    { id: 2, name: 'Product 2', price: 30 },
    { id: 3, name: 'Product 3', price: 40 },
  ];

  return (
    <div className="grid grid-cols-3 gap-8">
      {products.map(product => (
        <div key={product.id} className="border p-4 rounded shadow-lg">
          <h2 className="text-lg font-bold">{product.name}</h2>
          <p className="text-gray-500">${product.price}</p>
          <button
            className="mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
