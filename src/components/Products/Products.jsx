import { useState, useEffect } from "react";
import { fetchProducts } from "../../services/productsService";
import ProductCard from "./ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [searchItem, setSearchItem] = useState("");

  // Category filtering
  let filteredProducts = products;

  if (selectedCategory !== "All") {
    filteredProducts = products.filter(
      (product) => product.category === selectedCategory
    );
  }

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // Fetch products
  useEffect(() => {
    fetchProducts()
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading Products...</p>;
  if (error) return <p>Error: {error}</p>;

  // Search functionality
  let searchedProducts = filteredProducts.filter((product) =>
    product.name.toLowerCase().includes(searchItem.toLowerCase())
  );

  // Sorting functionality
  let sortedProducts = [...searchedProducts];

  if (sortOrder === "lowToHigh") {
    sortedProducts.sort((a, b) => a.priceCents - b.priceCents);
  } else if (sortOrder === "highToLow") {
    sortedProducts.sort((a, b) => b.priceCents - a.priceCents);
  }

  return (
    <>
      {/* Search */}
      <input
        type="text"
        value={searchItem}
        onChange={(e) => setSearchItem(e.target.value)}
        placeholder="Search products..."
        className="w-full sm:max-w-md px-4 py-3 mb-2
          text-sm sm:text-base
          border border-gray-300 rounded-xl
          bg-white text-gray-900
          placeholder:text-gray-400
          shadow-sm outline-none
          transition-all duration-200
          focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
      />

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
              selectedCategory === category
                ? "bg-gray-900 text-white border-gray-900 shadow-md"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 hover:border-gray-500"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Sorting */}
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
      >
        <option value="default">Default</option>
        <option value="lowToHigh">Price: Low to High</option>
        <option value="highToLow">Price: High to Low</option>
      </select>

      {/* Product heading and count */}
      <h2 className="text-2xl font-bold mb-4">Our Products</h2>

      <p className="text-sm text-gray-800">
        Showing {sortedProducts.length} products
      </p>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
        {sortedProducts.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 py-10">
            No products found. Try another search.
          </p>
        ) : (
          sortedProducts
            .slice(0, 8)
            .map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
        )}
      </div>
    </>
  );
}

export default Products;
