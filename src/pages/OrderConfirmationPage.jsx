import { useLocation, Link, Navigate } from "react-router-dom";
import { CheckCircle2, Package, MapPin, ShoppingBag } from "lucide-react";

function OrderConfirmationPage() {
  const location = useLocation();
  const order = location.state?.order;

  // Prevent access without a valid order
  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <CheckCircle2
              size={72}
              className="text-green-500"
              strokeWidth={1.5}
            />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-500 mt-3">
            Thank you for shopping with us. Your order has been received.
          </p>

          <p className="text-sm text-gray-400 mt-2">
            A confirmation will be sent to {order.customer.email}
          </p>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <Package className="text-blue-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-800">
              Order Summary
            </h2>
          </div>

          <div className="space-y-4">
            {order.products.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b border-gray-100 pb-4"
              >
                <div>
                  <h3 className="font-medium text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold text-gray-800">
                  ${((item.priceCents * item.quantity) / 100).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          {/* Price Breakdown */}
          <div className="space-y-3 pt-5">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${(order.subtotal / 100).toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>
                {order.shippingCost === 0
                  ? "FREE"
                  : `$${(order.shippingCost / 100).toFixed(2)}`}
              </span>
            </div>

            <div className="border-t border-gray-200 pt-4 flex justify-between">
              <span className="text-lg font-bold text-gray-900">
                Total Paid
              </span>
              <span className="text-xl font-bold text-green-600">
                ${(order.total / 100).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="text-blue-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-800">
              Delivery Address
            </h2>
          </div>

          <div className="text-gray-600 space-y-1">
            <p className="font-semibold text-gray-800">
              {order.customer.fullName}
            </p>
            <p>{order.customer.streetAddress}</p>
            <p>
              {order.customer.city}, {order.customer.state} -{" "}
              {order.customer.pinCode}
            </p>
            <p>{order.customer.country}</p>
            <p className="pt-2">Contact:{order.customer.phone}</p>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
          >
            <ShoppingBag size={20} />
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmationPage;
