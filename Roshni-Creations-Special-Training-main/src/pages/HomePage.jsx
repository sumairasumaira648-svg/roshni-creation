import "react";
import Hero from "../components/Hero/Hero";
import CategoryRibbon from "../components/Category/CategoryRibbon";
import BestProducts from "../components/BestProducts/BestProducts";

const HomePage = () => {
  return (
    <>
      <Hero />
      <CategoryRibbon />
      <BestProducts />
    </>
  );
};

export default HomePage;
