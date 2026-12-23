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

// Monta "/catalogo?..." ou só "/catalogo" quando não há parâmetros
function catalogUrl(query) {
  return query ? `/catalogo?${query}` : "/catalogo";
}

export async function generateMetadata({ searchParams }) {
  const { q } = sanitizeParams(await searchParams);

  if (q) return { title: `Resultados para “${q}”` };

  return {
    title: "Tênis Masculinos",
    description:
      "Veja os tênis masculinos da SoleLab e filtre por marca, tamanho, cor e preço.",
  };
}

export default async function CatalogPage({ searchParams }) {
  // Valores inválidos na URL são descartados em vez de quebrar a página
  const current = sanitizeParams(await searchParams);

  const [{ data: products, meta }, filters] = await Promise.all([
    getProducts({ ...current, per_page: PER_PAGE }),
    getFilters(),
  ]);

  // Página que não existe (ex.: ?page=999): leva para a última, mantendo os filtros
  if (meta.current_page > meta.last_page) {
    redirect(
      catalogUrl(
        buildQuery(current, {
          page: meta.last_page > 1 ? String(meta.last_page) : "",
        })
      )
    );
  }

  const searching = Boolean(current.q);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <nav className="text-xs text-muted">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        {" / Masculino / "}
        <span className="text-ink">Tênis</span>
      </nav>

      <h1 className="mt-2 text-3xl font-extrabold">
        {searching ? <>Resultados para “{current.q}”</> : "Tênis Masculinos"}
      </h1>

      {searching && (
        <Link
          href={catalogUrl(buildQuery(current, { q: "", page: "" }))}
          className="mt-2 inline-block text-sm text-muted underline"
        >
          Limpar busca
        </Link>
      )}

      <div className="mt-6 grid gap-4 lg:mt-8 lg:gap-8 lg:grid-cols-[260px_1fr]">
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
              <Link href="/catalogo" className="mt-3 inline-block underline">
                Limpar busca e filtros
              </Link>
            </div>
          ) : (
            <div className="-mx-4 mt-6 grid grid-cols-2 gap-x-1 gap-y-6 sm:mx-0 sm:gap-4 lg:grid-cols-3">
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
