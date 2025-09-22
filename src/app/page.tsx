import Image from "next/image";
import ProductList from "@/components/product-list";
import Cart from "@/components/cart";

export default function Home() {
  return (
    <main className="p-4 lg:flex lg:space-x-8">
      <div className="lg:w-2/3">
        <h1 className="text-3xl font-bold mb-6">Desserts</h1>
        <ProductList />
      </div>
      <div className="lg:w-1/3 mt-8 lg:mt-0">
        <Cart />
      </div>
    </main>
  );
}
