function Hero() {
  return (
    <>
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center px-6 py-12">
          <div>
            <h1 className="text-3xl font-bold text-gray-500">
              Discover your perfect Style
            </h1>
            <p className="mt-4 text-gray-600 text-2xl">
              Explore our latest collection of prodcuts designed for your
              lifestyle.
            </p>
            <button className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Shop Now
            </button>
          </div>
          <div className="group relative overflow-hidden rounded-lg shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200"
              alt="Modern fashion collection"
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
            />
          </div>
        </div>
      </section>
    </>
  );
}
export default Hero;
