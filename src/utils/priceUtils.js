export const getPriceRange = (products) => {
  if (products.length === 0) {
    return {
      minPrice: 0,
      maxPrice: 0,
    };
  }
  const prices = products.map((product) => product.priceCents);
  return {
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
  };
};
