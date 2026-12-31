const API_URL =
  "https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json";

export const fetchCategories = async () => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }

    const products = await response.json();

    const categories = [
      ...new Map(
        products.map((product) => [
          product.category,
          {
            name: product.category,
            image: product.image,
          },
        ])
      ).values(),
    ];

    return categories;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};
