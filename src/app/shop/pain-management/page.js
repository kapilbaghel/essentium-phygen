import PainManagement from "@/components/shop/categories/PainManagement";
import ProductGrid from "@/components/shop/ProductGrid";
import painManagementProducts from "@/components/shop/data/painManagementProducts";

export default function PainManagementPage() {
  return (
    <main>
      <PainManagement />

      <ProductGrid products={painManagementProducts} />
    </main>
  );
}