import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

function ProductDetailPage() {
  const { products, loading, error } = useProducts();
  const { id } = useParams();

  const [quantity, setQuantity] = useState(1);

  const product = products.find((product) => product.id === id);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading product...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-semibold text-gray-600">
          Product not found.
        </p>
      </div>
    );
  }

  const { image, name, description, priceCents, rating, category } = product;

  const price = (priceCents / 100).toFixed(2);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mb-8">
          <Link
            to="/products"
            className="text-black hover:underline mx-2 font-bold  hover:underline-none"
          >
            &larr; Back to Products
          </Link>
          <span className="text-gray-900 font-medium">{name}</span>
        </p>

        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 bg-white rounded-2xl shadow-sm p-5 sm:p-8">
          {/* Product Image */}
          <div className="bg-gray-50 rounded-xl flex items-center justify-center p-6">
            <img
              src={image}
              alt={name}
              className="w-full h-72 sm:h-96 object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">
              {category}
            </span>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3">
              {name}
            </h1>

            {/* Rating */}
            {rating && (
              <div className="flex items-center gap-2 mt-4">
                <span className="text-yellow-500 text-lg">★</span>
                <span className="font-semibold text-gray-800">
                  {rating.stars}
                </span>
                <span className="text-gray-500 text-sm">
                  ({rating.count} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <p className="text-3xl font-bold text-gray-900 mt-6">${price}</p>

            {/* Description */}
            <div className="mt-6">
              <h2 className="font-semibold text-gray-900 mb-2">
                Product Description
              </h2>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                {description}
              </p>
            </div>

            {/* Quantity */}
            <div className="mt-7">
              <p className="font-semibold text-gray-900 mb-3">Quantity</p>

              <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="px-4 py-2 text-lg hover:bg-gray-100"
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span className="px-5 font-semibold">{quantity}</span>

                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="px-4 py-2 text-lg hover:bg-gray-100"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <button
                className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
                onClick={() => alert("Cart functionality coming soon!")}
              >
                Add to Cart
              </button>

              <button
                className="flex-1 border border-indigo-600 text-indigo-600 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
                onClick={() => alert("Buy Now functionality coming soon!")}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetailPage;
