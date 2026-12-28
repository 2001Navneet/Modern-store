import { useState, useEffect } from "react";
import { fetchCategories } from "../services/categoriesService";
import CategoriesCard from "./CategoriesCard";
function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  if (loading) return <p>Loading categories...</p>;
  return (
    <>
      <h1 className="text-2xl font-bold">Categories</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
        {categories.slice(0, 8).map((category) => (
          <CategoriesCard key={category.id} category={category} />
        ))}
      </div>
    </>
  );
}
export default Categories;
