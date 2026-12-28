const API_URL =
  "https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json";
export const fetchProducts = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Failed to fetch productss");
    }
    const data = await response.json();
    console.log(`Here is your data`, data);
    return data;
  } catch (error) {
    console.error("Error fetching Products:", error);
    throw error;
  }
};
