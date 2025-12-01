import ProductShowcase from "@/components/Ventes/ProductShowcase/ProductShowcase";
import Ventes from "@/components/Ventes/Ventes";

export default function page() {
  return (
    <div className="relative overflow-hidden bg-black">
      <Ventes />
      <ProductShowcase />
    </div>
  )
}
