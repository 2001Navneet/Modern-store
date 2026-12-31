import { useCart } from "../hooks/useCart";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutSchema } from "../schemas/checkoutSchema";
import { useNavigate } from "react-router-dom";
function CheckoutPage() {
  const navigate = useNavigate();

  // Get cart data from Cart Context
  const { cart, clearCart } = useCart();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(checkoutSchema) });
  function onSubmit(data) {
    const order = {
      customer: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        streetAddress: data.streetAddress,
        city: data.city,
        state: data.state,
        pinCode: data.pinCode,
        country: data.country,
      },

      products: cart.map((item) => {
        return {
          id: item.id,
          name: item.name,
          quantity: item.quantity,
          priceCents: item.priceCents,
        };
      }),

      subtotal: subtotal,
      shippingCost: shippingCost,
      total: total,
    };
    clearCart(); // Clear the cart after placing the order
    navigate("/order-confirmation", { state: { order } });
    console.log(order);
  }

  // Calculate subtotal by multiplying product price with quantity
  const subtotal = cart.reduce(
    (total, item) => total + item.priceCents * item.quantity,
    0
  );

  // Calculate total quantity of all products
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Free shipping for now
  const shippingCost = 0;

  // Calculate final amount payable
  const total = subtotal + shippingCost;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Checkout</h1>

          <p className="text-gray-500 mt-2">
            Complete your details to place your order.
          </p>
        </div>

        {/* Main Checkout Layout */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* LEFT SIDE - CUSTOMER DETAILS AND ADDRESS */}
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Information */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Customer Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your full name"
                      {...register("fullName")}
                      className={`w-full border ${
                        errors.fullName ? "border-red-500" : "border-gray-200"
                      } rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900 transition`}
                    />
                    {errors.fullName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      placeholder="example@gmail.com"
                      {...register("email")}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      {...register("phone")}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                    />
                    {errors.phone && (
                      <p className="text-red-500 mt-1 text-sm">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Delivery Address
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Street Address */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Street Address
                    </label>

                    <input
                      type="text"
                      placeholder="House number, street, area"
                      {...register("streetAddress")}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900 transition"
                    />
                    {errors.streetAddress && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.streetAddress.message}
                      </p>
                    )}
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      City
                    </label>

                    <input
                      type="text"
                      placeholder="Enter city"
                      {...register("city")}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900 transition"
                    />
                  </div>

                  {/* State */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      State
                    </label>

                    <input
                      type="text"
                      placeholder="Enter state"
                      {...register("state")}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900 transition"
                    />
                  </div>

                  {/* PIN Code */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      PIN Code
                    </label>

                    <input
                      type="text"
                      placeholder="6-digit PIN code"
                      {...register("pinCode")}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900 transition"
                    />
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Country
                    </label>

                    <input
                      type="text"
                      {...register("country")}
                      defaultValue="India"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900 transition"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - ORDER SUMMARY */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:sticky lg:top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              {/* Check whether cart is empty */}
              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-6">
                  Your cart is empty.
                </p>
              ) : (
                /* Display all products in the cart */
                <div className="space-y-4 mb-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                      {/* Product Image */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-contain rounded-xl bg-gray-100"
                      />

                      {/* Product Information */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 line-clamp-1">
                          {item.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      {/* Individual Product Total */}
                      <p className="font-bold text-gray-900">
                        ${((item.priceCents * item.quantity) / 100).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Price Breakdown */}
              <div className="border-t border-gray-100 pt-5 space-y-4">
                {/* Total Items */}
                <div className="flex justify-between text-gray-600">
                  <span>Total Items</span>

                  <span className="font-semibold text-gray-900">
                    {totalItems}
                  </span>
                </div>

                {/* Subtotal */}
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>

                  <span className="font-semibold text-gray-900">
                    ${(subtotal / 100).toFixed(2)}
                  </span>
                </div>

                {/* Shipping Cost */}
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>

                  <span className="font-semibold text-green-600">Free</span>
                </div>

                {/* Final Total */}
                <div className="border-t border-gray-100 pt-5 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>

                  <span className="text-2xl font-extrabold text-gray-900">
                    ${(total / 100).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Place Order Button - Logic to be implemented */}
              <button
                type="submit"
                disabled={cart.length === 0}
                className="w-full mt-6 bg-gray-900 text-white py-3.5 rounded-xl font-bold hover:bg-gray-700 active:scale-[0.98] transition-all shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Place Order
              </button>

              {/* Checkout Security Message */}
              <p className="text-xs text-center text-gray-400 mt-4">
                🔒 Secure checkout · Easy shopping
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CheckoutPage;
