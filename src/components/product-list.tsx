// components/product-list.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch("/db/data.json");
      const data: Product[] = await response.json();
      setProducts(data);
    }
    fetchProducts();
  }, []);

  return (
    <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
      {products.map((product) => (
        <div key={product.name} className="border p-4 rounded-lg">
          <Image
            src={product.image.thumbnail}
            alt={product.name}
            width={150}
            height={150}
            className="w-full h-auto mb-2"
          />
          <h3 className="text-lg font-semibold">{product.name}</h3>
          <p className="text-gray-500">{product.category}</p>
          <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
          <Button className="mt-2" onClick={() => addToCart(product)}>
            Add to Cart
          </Button>
        </div>
      ))}
    </div>
  );
}
