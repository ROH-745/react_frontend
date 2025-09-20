import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch cart items from API
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/cart/");
        const data = await response.json();
        setCartItems(data);
      } catch (error) {
        console.error("Error fetching cart items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + parseFloat(item.total_price),
    0
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="pt-24 max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Your Cart</h1>

        {loading ? (
          <p className="text-gray-600 text-lg">Loading cart items...</p>
        ) : cartItems.length === 0 ? (
          <p className="text-gray-600 text-lg">Your cart is empty.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="md:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-md p-4 flex items-center justify-between"
                >
                  <div className="text-left">
                    <h2 className="text-lg font-bold">
                      {item.product_details.productname}
                    </h2>
                    <p className="text-gray-600">
                      Category: {item.product_details.category.categoryname}
                    </p>
                    <p className="text-gray-700">{item.product_details.description}</p>
                    <p className="text-gray-700">Stock: {item.product_details.stock}</p>
                    <p className="text-purple-600 font-semibold">
                      ${parseFloat(item.product_details.price).toFixed(2)}
                    </p>
                  </div>

                  <div className="flex flex-col items-center space-y-2">
                    <p className="text-gray-700">Qty: {item.quantity}</p>
                    <p className="font-semibold text-gray-800">
                      Total: ${parseFloat(item.total_price).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col">
              <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Items:</span>
                <span className="font-semibold">{cartItems.length}</span>
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-gray-600">Total:</span>
                <span className="font-bold text-purple-600 text-lg">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
              <button className="bg-purple-500 text-white py-3 rounded-xl font-semibold hover:bg-purple-600 transition">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
