import ProductHero from "../components/products/ProductHero";
import ProductOverview from "../components/Products/ProductOverview";
import ProductGrid from "../components/Products/ProductGrid";
import ProductProcess from "../components/Products/ProductProcess";
import WhyChooseProducts from "../components/Products/WhyChooseProducts";
import FAQ from "../components/Products/FAQ";
import ProductCTA from "../components/Products/ProductCTA";

export default function Products() {
  return (
    <>
      <ProductHero />
      <ProductOverview />
      <ProductGrid />
      <ProductProcess />
      <WhyChooseProducts />
      <FAQ />
      <ProductCTA />
    </>
  );
}  

{/* 
  
import ProductHero from "../components/products/ProductHero";
import ProductIntro from "../components/products/ProductIntro";
import ProductCategories from "../components/products/ProductCategories";
import ProductBenefits from "../components/products/ProductBenefits";
import ProductCTA from "../components/products/ProductCTA";

export default function Products() {
  return (
    <>
      <ProductHero />
      <ProductIntro />
      <ProductCategories />
      <ProductBenefits />
      <ProductCTA />
    </>
  );
}  
*/}