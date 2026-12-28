import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Products from "../components/Products/Products";

function ProductsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Explore Our Products
            </h1>

            <p className="text-gray-500 text-sm md:text-base">
              Discover products you'll love at great prices.
            </p>
          </div>

          <Products />
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ProductsPage;
