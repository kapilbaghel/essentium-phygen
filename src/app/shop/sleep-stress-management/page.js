import SleepStressManagement from "@/components/shop/categories/SleepStressManagement";
import ProductGrid from "@/components/shop/ProductGrid";
import sleepStressProducts from "@/components/shop/data/sleepStressProducts";

export default function Page() {
  return (
    <main>

      <SleepStressManagement />

      <ProductGrid products={sleepStressProducts} />

    </main>
  );
}