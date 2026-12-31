import { useCart } from "../hooks/useCart";
import { Link } from "react-router-dom";

function CartPage() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart } =
    useCart();

  const subtotal = cart.reduce(
    (total, item) => total + item.priceCents * item.quantity,
    0
  );

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
            <div className="text-5xl mb-4">🛒</div>

            <h2 className="text-2xl font-bold text-gray-800">
              Your cart is empty
            </h2>

            <p className="text-gray-500 mt-2 mb-6">
              Looks like you haven't added anything yet. Explore our collection
              and find something you love!
            </p>

            <Link
              to="/products"
              className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col sm:flex-row gap-5 items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 object-contain rounded-xl bg-gray-50"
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

                    <div className="flex items-center gap-3 mt-4 flex-wrap">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="w-9 h-9 rounded-lg border border-gray-200 hover:bg-gray-100 font-bold transition"
                      >
                        −
                      </button>

                      <span className="font-semibold text-gray-800">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="w-9 h-9 rounded-lg border border-gray-200 hover:bg-gray-900 hover:text-white font-bold transition"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-2 text-sm font-semibold text-red-500 hover:text-red-700 transition"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <p className="font-bold text-gray-900">
                    ${((item.priceCents * item.quantity) / 100).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:sticky lg:top-24">
              <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>

              <div className="border-b border-gray-100 py-5 space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Total items</span>
                  <span className="font-semibold text-gray-900">
                    {totalItems}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">
                    ${(subtotal / 100).toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
              </div>

              <div className="flex justify-between items-center py-5">
                <span className="text-lg font-bold text-gray-900">Total</span>

                <span className="text-2xl font-extrabold text-gray-900">
                  ${(subtotal / 100).toFixed(2)}
                </span>
              </div>

              <Link
                to="/checkout"
                className=" text-center px-1 w-full bg-gray-900 text-white py-3.5 rounded-xl font-bold hover:bg-gray-700 active:scale-[0.98] transition-all shadow-md"
              >
                Proceed to Checkout
              </Link>

              <p className="text-xs text-center text-gray-400 mt-4">
                Secure checkout · Easy shopping
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;
