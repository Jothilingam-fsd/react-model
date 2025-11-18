import React, { useEffect, useRef } from "react";

function CartModal({ isOpen, cartItems, onClose, onRemoveItem }) {
  const overlayRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
      if (closeButtonRef.current) closeButtonRef.current.focus();
    } else {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleOverlayClick(e) {
    if (e.target === overlayRef.current) {
      onClose();
    }
  }

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-modal-title"
    >
      <div className="bg-white rounded-lg shadow-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
        <header className="flex justify-between items-center border-b border-gray-200 px-6 py-4 sticky top-0 bg-white z-10">
          <h2
            id="cart-modal-title"
            className="text-xl font-semibold text-gray-900"
          >
            Cart ({cartItems.length})
          </h2>
          <button
            onClick={onClose}
            ref={closeButtonRef}
            aria-label="Close cart modal"
            className="text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </header>
        {cartItems.length === 0 ? (
          <p className="p-6 text-center text-gray-700 font-medium">
            Your cart is empty.
          </p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="flex gap-4 items-center px-6 py-4 hover:bg-gray-50"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 object-contain flex-shrink-0 rounded"
                  loading="lazy"
                />
                <div className="flex flex-col flex-grow min-w-0">
                  <h3
                    title={item.title}
                    className="text-gray-900 font-semibold truncate"
                  >
                    {item.title}
                  </h3>
                  <span className="text-indigo-600 font-bold">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={() => onRemoveItem(item.id)}
                  type="button"
                  className="text-red-600 hover:text-red-800 font-semibold focus:outline-none focus:ring-2 focus:ring-red-500 rounded"
                  aria-label={`Remove ${item.title} from cart`}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default CartModal;
