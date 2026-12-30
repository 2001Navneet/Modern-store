import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cart } = useCart();
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  return (
    <header className="bg-white shadow-md sticky top-0 z-50 ">
      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between"
      >
        {/* Logo */}
        <a href="#home" className="text-2xl font-bold">
          Modern<span className="text-blue-500">Store.</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-6">
          <li>
            <Link to="/" className="nav-links">
              Home
            </Link>
          </li>
          <li>
            <Link to="/products" className="nav-links">
              Products
            </Link>
          </li>
          <li>
            <a href="#categories" className="nav-links">
              Categories
            </a>
          </li>
          <li>
            <a href="#about" className="nav-links">
              About
            </a>
          </li>
        </ul>

        {/* Cart and Hamburger */}
        <div className="flex items-center gap-4">
          <Link
            to="/cart"
            className="relative text-white bg-slate-900 px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors"
          >
            Cart
            <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center shadow-sm">
              {totalItems}
            </span>
          </Link>

          <button
            className="md:hidden text-2xl"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        onClick={() => setIsMenuOpen(false)}
        className={`fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-white z-50 p-6
        transform transition-transform duration-300 ease-in-out md:hidden
        ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold">Menu</h2>

          <button
            onClick={() => setIsMenuOpen(false)}
            className="text-2xl"
            aria-label="Close navigation menu"
          >
            ✕
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <ul className="flex flex-col gap-6">
          <li>
            <a
              href="#home"
              className="nav-links"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#products"
              className="nav-links"
              onClick={() => setIsMenuOpen(false)}
            >
              Products
            </a>
          </li>
          <li>
            <a
              href="#categories"
              className="nav-links"
              onClick={() => setIsMenuOpen(false)}
            >
              Categories
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="nav-links"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
