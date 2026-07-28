import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-orange-500 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Unegui Clone</h1>

        <Link
          href="/new"
          className="bg-white text-orange-500 px-4 py-2 rounded-xl font-semibold hover:bg-gray-100 transition"
        >
          Зар нэмэх
        </Link>
      </div>
    </header>
  );
}