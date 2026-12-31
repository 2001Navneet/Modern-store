import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Truck,
  ShieldCheck,
  Headphones,
  Heart,
} from "lucide-react";

function AboutPage() {
  const features = [
    {
      icon: <ShoppingBag size={28} />,
      title: "Quality Products",
      description:
        "We focus on bringing you quality products that offer great value.",
    },
    {
      icon: <Truck size={28} />,
      title: "Fast Delivery",
      description:
        "We aim to make your shopping experience convenient with reliable delivery.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Secure Shopping",
      description:
        "Your shopping experience and personal information matter to us.",
    },
    {
      icon: <Headphones size={28} />,
      title: "Customer Support",
      description:
        "We're committed to making your shopping journey smooth and enjoyable.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-blue-400 font-semibold uppercase tracking-widest mb-4">
            About Modern Store
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Shopping Made
            <span className="text-blue-400"> Simple.</span>
          </h1>

          <p className="text-gray-300 max-w-2xl mx-auto mt-6 text-lg leading-relaxed">
            We believe shopping should be simple, convenient and enjoyable. Our
            goal is to bring great products and a smooth shopping experience
            together in one place.
          </p>

          <Link
            to="/products"
            className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-lg font-semibold transition-colors"
          >
            Explore Products
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-600 font-semibold uppercase tracking-wider mb-3">
              Our Story
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              More Than Just an Online Store
            </h2>

            <p className="text-gray-600 mt-6 leading-relaxed">
              Modern Store was created with a simple idea: make online shopping
              easier for everyone. We bring products together in a clean and
              convenient shopping experience.
            </p>

            <p className="text-gray-600 mt-4 leading-relaxed">
              From discovering products to completing your order, we want every
              step to feel effortless. We're always looking for ways to make
              shopping better.
            </p>
          </div>

          <div className="bg-blue-50 rounded-3xl p-8 md:p-12 flex items-center justify-center min-h-72">
            <div className="text-center">
              <ShoppingBag
                size={90}
                strokeWidth={1.2}
                className="text-blue-600 mx-auto"
              />
              <h3 className="text-2xl font-bold text-slate-900 mt-6">
                Modern Shopping
              </h3>
              <p className="text-gray-500 mt-2">
                Simple. Convenient. Customer-focused.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-600 font-semibold uppercase tracking-wider mb-3">
              Why Modern Store
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Why Shop With Us?
            </h2>

            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              We're focused on making every part of your shopping experience
              better.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-7 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="text-blue-600 bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-5">
                  {feature.icon}
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="text-gray-500 mt-3 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Heart size={36} className="text-blue-600 mx-auto mb-5" />

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Thank You for Choosing Us
          </h2>

          <p className="text-gray-500 mt-5 max-w-xl mx-auto leading-relaxed">
            Every visit matters to us. Discover something you love and enjoy a
            simpler way to shop.
          </p>

          <Link
            to="/products"
            className="inline-block mt-8 bg-slate-900 hover:bg-slate-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
