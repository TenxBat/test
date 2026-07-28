// app/new/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const CATEGORIES = ["Автомашин", "Гар утас", "Компьютер", "Барилгын материал"];

export default function NewListingPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    price: "",
    image: "",
    location: "",
    category: CATEGORIES[0],
  });
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title || !form.price || !form.location) {
      setError("Гарчиг, үнэ, байршлыг заавал бөглөнө үү.");
      return;
    }

    const listing = {
      id: Date.now(),
      title: form.title,
      price: Number(form.price),
      image:
        form.image ||
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
      location: form.location,
      category: form.category,
    };

    const existing = JSON.parse(
      localStorage.getItem("customListings") || "[]"
    );
    localStorage.setItem(
      "customListings",
      JSON.stringify([...existing, listing])
    );

    router.push("/");
  };

  return (
    <main className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold mb-6">Шинэ зар нэмэх</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            name="title"
            placeholder="Гарчиг"
            value={form.title}
            onChange={handleChange}
            className="p-3 rounded-xl border outline-none focus:ring-2 focus:ring-orange-400"
          />

          <input
            name="price"
            type="number"
            placeholder="Үнэ (₮)"
            value={form.price}
            onChange={handleChange}
            className="p-3 rounded-xl border outline-none focus:ring-2 focus:ring-orange-400"
          />

          <input
            name="image"
            placeholder="Зургийн URL (заавал биш)"
            value={form.image}
            onChange={handleChange}
            className="p-3 rounded-xl border outline-none focus:ring-2 focus:ring-orange-400"
          />

          <input
            name="location"
            placeholder="Байршил"
            value={form.location}
            onChange={handleChange}
            className="p-3 rounded-xl border outline-none focus:ring-2 focus:ring-orange-400"
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="p-3 rounded-xl border outline-none focus:ring-2 focus:ring-orange-400"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition"
          >
            Нийтлэх
          </button>
        </form>
      </div>
    </main>
  );
}
