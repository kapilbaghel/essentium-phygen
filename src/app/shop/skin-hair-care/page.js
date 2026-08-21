import SkinHairCare from "@/components/shop/categories/SkinHairCare";
import ProductGrid from "@/components/shop/ProductGrid";
import skinHairCareProducts from "@/components/shop/data/skinHairCareProducts";

export default function SkinHairCarePage() {
  return (
    <main>
      <SkinHairCare />

      <ProductGrid products={skinHairCareProducts} />
    </main>
  );
}