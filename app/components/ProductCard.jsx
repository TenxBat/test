export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-56 object-cover"
      />

      <div className="p-4">
        <h2 className="font-bold text-lg line-clamp-2">{product.title}</h2>

        <p className="text-orange-500 text-xl font-bold mt-2">
          {product.price.toLocaleString()}₮
        </p>

        <div className="flex items-center justify-between mt-4 text-gray-500 text-sm">
          <span>{product.location}</span>
          <span>{product.category}</span>
        </div>

        <button className="mt-4 w-full bg-orange-500 text-white py-2 rounded-xl font-semibold hover:bg-orange-600 transition">
          Сагслах
        </button>
      </div>
    </div>
  );
}
