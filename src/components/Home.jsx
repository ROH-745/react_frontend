import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const navigate = useNavigate();

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/categories/");
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/products/");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoadingProducts(false);
      }
    };
    fetchProducts();
  }, []);

  // Handle Add to Cart
  // Handle Add to Cart
const handleAddToCart = async (productId) => {
  const token = localStorage.getItem("access");
  if (!token) {
    alert("You must be logged in to add items to cart.");
    return;
  }

  try {
    const response = await fetch("http://127.0.0.1:8000/api/cart/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // <-- Ensure exactly this
      },
      body: JSON.stringify({ product: productId, quantity: 1 }),
    });

    if (response.ok) {
      navigate("/cart");
    } else {
      const data = await response.json();
      console.error("Cart API error:", data);
      alert(data.detail || "Error adding product to cart. Please try again.");
    }
  } catch (error) {
    console.error("Network error:", error);
    alert("Something went wrong. Please try again.");
  }
};



  return (
    <div className="min-h-screen bg-gradient-to-r from-green-300 via-blue-400 to-purple-500">
      <Navbar />

      <div className="pt-24 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl font-bold text-white mb-6">Welcome to MyApp</h1>
        <p className="text-white text-lg max-w-xl mb-12">
          Explore our categories and latest products. Enjoy a modern, responsive interface built with React and Tailwind CSS.
        </p>

        {/* Categories Section */}
        <h2 className="text-3xl font-bold text-white mb-6">Categories</h2>
        {loadingCategories ? (
          <p className="text-white mb-12">Loading categories...</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-12 w-full max-w-6xl">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`flex flex-col items-center justify-center h-32 rounded-xl text-white text-center text-xl font-semibold shadow-lg ${
                  cat.isfeatured ? "bg-blue-500" : "bg-gray-500"
                } hover:scale-105 transition`}
              >
                <p>{cat.categoryname}</p>
                {cat.description && (
                  <p className="text-sm mt-1">{cat.description}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Products Section */}
        <h2 className="text-3xl font-bold text-white mb-6">Products</h2>
        {loadingProducts ? (
          <p className="text-white mb-12">Loading products...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-6xl mb-12 px-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition"
              >
                <div className="h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center text-gray-500 font-semibold">
                  Image
                </div>
                <h3 className="text-lg font-bold mb-2">{product.productname}</h3>
                <p className="text-gray-700 mb-2">
                  Category: {product.category?.categoryname}
                </p>
                <p className="text-gray-700 mb-2">{product.description}</p>
                <p className="text-gray-700 mb-2">Stock: {product.stock}</p>
                <p className="text-purple-600 font-semibold mb-4">${product.price}</p>
                <button
                  onClick={() => handleAddToCart(product.id)}
                  className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
