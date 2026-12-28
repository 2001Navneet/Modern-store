const API_URL =
  "https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json";
export const fetchCategories = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};
