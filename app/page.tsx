// app/page.tsx
"use client";

import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard.jsx";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  location: string;
  category: string;
};

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Бүх ангилал");

  useEffect(() => {
    const staticProducts: Product[] = [
      {
        id: 1,
        title: "iPhone 15 Pro Max",
        price: 4500000,
        image:
          "https://images.unsplash.com/photo-1695048133142-1a20484d2569",
        location: "Ulaanbaatar",
        category: "Гар утас",
      },
      {
        id: 2,
        title: "MacBook Pro M3",
        price: 7800000,
        image:
          "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
        location: "Darkhan",
        category: "Компьютер",
      },
      {
        id: 3,
        title: "Toyota Prius 30",
        price: 32000000,
        image:
          "https://images.unsplash.com/photo-1494976388531-d1058494cdd8",
        location: "Erdenet",
        category: "Автомашин",
      },
      {
        id: 4,
        title: "Зэс кабель 5x10",
        price: 850000,
        image:
          "https://images.unsplash.com/photo-1581092160607-ee22621dd758",
        location: "Ulaanbaatar",
        category: "Барилгын материал",
      },
    ];

    const customListings: Product[] = JSON.parse(
      localStorage.getItem("customListings") || "[]"
    );

    setProducts([...customListings, ...staticProducts]);
  }, []);

  const filteredProducts = products.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "Бүх ангилал" || item.category === category)
  );

  return (
    <main className="min-h-screen bg-gray-100">
      {/* Search */}
      <section className="max-w-7xl mx-auto px-4 mt-6">
        <input
          type="text"
          placeholder="Хайлт хийх..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-4 rounded-2xl border outline-none focus:ring-2 focus:ring-orange-400"
        />
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 mt-6 flex gap-3 flex-wrap">
        {[
          "Бүх ангилал",
          "Автомашин",
          "Гар утас",
          "Компьютер",
          "Барилгын материал",
        ].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full shadow transition ${
              category === cat
                ? "bg-orange-500 text-white"
                : "bg-white hover:bg-orange-500 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </section>
    </main>
  );
}