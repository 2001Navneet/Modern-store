import { Link } from "react-router-dom";
function ProductCard({ product }) {
  const { image, name, description, priceCents, id } = product;
  return (
    <div className=" hover:shadow-lg flex flex-col items-center p-4   shadow-md bg-white rounded-xl  transition-shadow duration-300 overflow-hidden">
      <Link to={`/product/${id}`}>
        <img src={image} alt={name} className="w-full h-52 object-contain" />
        <h2 className=" font-bold text-base line-clamp-1">{name}</h2>
        <p className="text-sm text-gray-500 line-clamp-2">{description}</p>
        <p className="text-lg font-bold">${(priceCents / 100).toFixed(2)}</p>
      </Link>
    </div>
  );
}
export default ProductCard;
