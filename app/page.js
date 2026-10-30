import { getProducts } from "@/lib/api";
import Link from "next/link";

export default async function Home() {
  const { data: products } = await getProducts();

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Catálogo</h1>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="rounded-lg border p-4 transition hover:border-gray-400">
            <p className="text-sm text-gray-500">{product.category.name}</p>
            <h2 className="font-semibold">{product.name}</h2>
            <p className="mt-2">R$ {Number(product.price).toFixed(2)}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}