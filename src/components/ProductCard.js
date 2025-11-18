import React from "react";

function ProductCard({ product, onAddToCart }) {
  const truncatedTitle =
    product.title.length > 50
      ? product.title.slice(0, 47) + "..."
      : product.title;

  const handleAddClick = () => {
    onAddToCart(product);
  };

  return (
    <article className="bg-white rounded-lg shadow-md flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        src={product.image}
        alt={product.title}
        loading="lazy"
        className="w-full h-48 object-contain p-4 bg-white"
      />
      <div className="flex-grow flex flex-col justify-between px-4 pb-4">
        <h3
          title={product.title}
          className="text-gray-900 font-semibold text-sm md:text-base mt-2 line-clamp-2"
        >
          {truncatedTitle}
        </h3>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-indigo-600 font-bold text-lg">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddClick}
            type="button"
            className="bg-indigo-600 text-white px-3 py-1 rounded-md text-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
            aria-label={`Add ${product.title} to cart`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
