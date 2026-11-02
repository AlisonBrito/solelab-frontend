import { getProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  const { data: products, meta } = await getProducts();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-xs text-muted">Início / Catálogo</p>
      <h1 className="mt-2 text-2xl font-bold">Catálogo</h1>
      <p className="mt-1 text-sm text-muted">{meta.total} produtos</p>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}