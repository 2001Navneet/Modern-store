import { useState, useEffect } from "react";
import { fetchCategories } from "../services/categoriesService";
import CategoriesCard from "./CategoriesCard";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
        setError("Failed to load categories.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <p className="text-center py-8">Loading categories...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 py-8">{error}</p>;
  }

  return (
    <section id="categories" className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">
        Shop by Category
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.slice(0, 8).map((category) => (
          <CategoriesCard key={category.name} category={category} />
        ))}
      </div>
    </section>
  );
}

export default Categories;
