function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-6 py-8 mt-12">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">

          {/* Brand */}
          <div>
            <h2 className="text-xl font-bold mb-3">
              MODERN STORE.
            </h2>
            <p className="text-gray-400 text-sm">
              Discover quality products at great prices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/products" className="hover:text-white">Products</a></li>
              <li><a href="/cart" className="hover:text-white">My Cart</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-3">Contact Us</h3>
            <p className="text-gray-400 text-sm">
              Email: support@modernstore.com
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Follow us on social media.
            </p>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-5 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Modern Store. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;