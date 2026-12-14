import Link from "next/link";
import { redirect } from "next/navigation";
import { getProducts, getFilters } from "@/lib/api";
import { buildQuery, sanitizeParams } from "@/lib/query";
import ProductCard from "@/components/ProductCard";
import CatalogFilters from "@/components/CatalogFilters";
import SortSelect from "@/components/SortSelect";
import Pagination from "@/components/Pagination";

// Com 9 produtos, 6 por página gera 2 páginas e dá para testar a paginação.
// Quando o catálogo crescer, troque para "12".
const PER_PAGE = "6";

export default async function Home({ searchParams }) {
  // Valores inválidos na URL são descartados em vez de quebrar a página
  const current = sanitizeParams(await searchParams);

  const [{ data: products, meta }, filters] = await Promise.all([
    getProducts({ ...current, per_page: PER_PAGE }),
    getFilters(),
  ]);

  // Página que não existe (ex.: ?page=999): leva para a última
  if (meta.current_page > meta.last_page) {
    const query = buildQuery(current, {
      page: meta.last_page > 1 ? String(meta.last_page) : "",
    });
    redirect(query ? `/?${query}` : "/");
  }

  const searching = Boolean(current.q);
  const clearSearch = buildQuery(current, { q: "", page: "" });

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-xs text-muted">Home / Masculino / Tênis</p>

      <h1 className="mt-2 text-3xl font-extrabold">
        {searching ? <>Resultados para “{current.q}”</> : "Tênis Masculinos"}
      </h1>

      {searching && (
        <Link
          href={clearSearch ? `/?${clearSearch}` : "/"}
          className="mt-2 inline-block text-sm text-muted underline"
        >
          Limpar busca
        </Link>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside>
          {/* A key reinicia o painel quando a URL muda, para os campos acompanharem */}
          <CatalogFilters
            key={JSON.stringify(current)}
            filters={filters}
            current={current}
          />
        </aside>

        <section>
          <div className="flex items-center justify-between rounded-lg border px-4 py-3 text-sm">
            <p>
              <strong>{meta.total}</strong> produtos encontrados
            </p>
            <SortSelect current={current} />
          </div>

          {products.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-muted">
                Nenhum produto encontrado com esses filtros.
              </p>
              <Link href="/" className="mt-3 inline-block underline">
                Limpar busca e filtros
              </Link>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  eager={index < 3}
                />
              ))}
            </div>
          )}

          <Pagination meta={meta} current={current} />
        </section>
      </div>
    </main>
  );
}