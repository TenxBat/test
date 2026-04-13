"use client";
import { useEffect, useState } from "react";
export default function Home() {
  const [value, setValue] = useState("");
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  const filtered = products.filter((filteredproducts) =>
    filteredproducts.title.includes(value.toLowerCase())
  );
  return (
    <div className="p-6 bg-black">
      <div className="grid grid-cols-4 grid-row-4 gap-4">
        {filtered.map((product) => (
          <div key={product.id}
            className="bg-white p-4 rounded">
            <h1 className="ml-[50px]">{product.title}</h1>
            <img src={product.image}className="h-[150px] ml-[120px]"/>
          </div>))}
      </div>
    </div>
  );
}