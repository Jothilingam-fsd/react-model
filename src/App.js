import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ProductsList from "./components/ProductsList";
import CartModal from "./components/CartModal";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setFetchError(null);
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProducts(data || []);
      } catch (error) {
        setFetchError("Failed to fetch products. Please try again later.");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  function handleAddToCart(product) {
    if (cart.find((item) => item.id === product.id)) {
      alert("Item already added to the cart");
      return;
    }
    setCart((prevCart) => [...prevCart, product]);
  }

  function handleRemoveFromCart(productId) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  }

  function toggleCartModal() {
    setIsCartOpen((prev) => !prev);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar cartCount={cart.length} onCartClick={toggleCartModal} />
      <main className="flex-grow container mx-auto px-4 py-6">
        {loading && (
          <p className="text-center text-gray-700 text-lg font-medium">
            Loading products...
          </p>
        )}
        {fetchError && (
          <p className="text-center text-red-600 font-semibold">{fetchError}</p>
        )}
        {!loading && !fetchError && (
          <ProductsList products={products} onAddToCart={handleAddToCart} />
        )}
      </main>
      <CartModal
        isOpen={isCartOpen}
        cartItems={cart}
        onClose={toggleCartModal}
        onRemoveItem={handleRemoveFromCart}
      />
    </div>
  );
}

export default App;
