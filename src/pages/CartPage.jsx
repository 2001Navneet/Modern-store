import { useCart } from "../hooks/useCart";

function CartPage() {
  const { cart } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-10 text-center">
            <h2 className="text-xl font-semibold text-gray-700">
              Your cart is empty
            </h2>
            <p className="text-gray-500 mt-2">
              Looks like you haven't added anything yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm p-5 flex flex-col sm:flex-row gap-5 items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-contain rounded-lg"
                />

                <div className="flex-1 w-full">
                  <h2 className="text-lg font-bold text-gray-900">
                    {item.name}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                    {item.description}
                  </p>

                  <p className="text-lg font-bold text-gray-900 mt-3">
                    ${(item.priceCents / 100).toFixed(2)}
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-1">Quantity</p>
                  <span className="bg-gray-100 px-4 py-2 rounded-lg font-semibold">
                    {item.quantity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;
