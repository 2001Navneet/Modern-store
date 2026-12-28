function CategoriesCard({ category }) {
  return (
    <div className="rounded-lg p-4 flex flex-col items-center gap-2 hover:shadow-lg transition-shadow duration-300 hover:scale-105">
      <img src={category.image} alt={category.name} />
      <h3 className="text-lg font-semibold">{category.name}</h3>
    </div>
  );
}
export default CategoriesCard;
