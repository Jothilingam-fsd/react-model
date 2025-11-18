import React from "react";
import ProductCard from "./ProductCard";

function ProductsList({ products, onAddToCart }) {
  if (!Array.isArray(products) || products.length === 0) {
    return (
      <p className="text-center text-gray-700 font-semibold">
        No products available.
      </p>
    );
  }
  return (
    <section
      aria-label="Products list"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  );
}

export default ProductsList;
