import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Categories />
      </main>
      <Footer />
    </>
  );
}
export default Home;
