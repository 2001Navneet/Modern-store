function CategoriesCard({ category }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
      <img
        src={category.image}
        alt={category.name}
        className="w-full h-40 object-contain p-4"
      />

      <h3 className="text-lg font-semibold text-slate-800 text-center pb-4">
        {category.name}
      </h3>
    </div>
  );
}

export default CategoriesCard;
