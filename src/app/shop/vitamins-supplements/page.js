import VitaminsSupplement from "@/components/shop/categories/VitaminsSupplement";
import ProductGrid from "@/components/shop/ProductGrid";
import vitaminsSupplementProducts from "@/components/shop/data/vitaminsSupplementProducts";

export default function VitaminsSupplementsPage() {
  return (
    <main>
      <VitaminsSupplement />

      <ProductGrid products={vitaminsSupplementProducts} />
    </main>
  );
}