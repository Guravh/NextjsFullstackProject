"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
export default function ShopPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/shop")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);
// console.log(products);

  return (
    <section className="bg-[#f2f2f2]">
      <h1 className="text-center text-[40px] font-normal tracking-[5px]">Shop</h1>
      <div className="products grid grid-cols-5 gap-x-8 gap-y-14 px-[7rem] py-[3rem] justify-items-center">
      {products.map((product) => (
        <div className="flex flex-col items-center text-center gap-2" key={product.id}>
          <Image
            src={product.image}
            alt={product.productName || "product image"}
            width={300}
            height={300}
            unoptimized
          />
          <p className="mt-4 text-[19px] leading-snug tracking-wide">{product.productName ?? "NOT Available"}</p>
          <p className="mt-1 font-semibold text-gray-900">{product.price ?? "NOT Available"}</p>
        </div>
      ))}
      </div>
    </section>
  );
}
