import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getProducts } from "@/lib/api";
import { formatPrice, getInstallment } from "@/lib/format";
import VariantSelector from "@/components/VariantSelector";
import ProductCard from "@/components/ProductCard";

// O getProduct daqui e o da página viram uma única chamada à API: o Next reaproveita o fetch
export async function generateMetadata({ params }) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        notFound();
    }

    return {
        title: product.name,
        description: `${product.name} por ${formatPrice(product.price)} na SoleLab. Escolha a cor e o tamanho.`,
    };
}

export default async function ProductPage({ params }) {
    const { id } = await params;

    // As duas buscas acontecem ao mesmo tempo
    const [product, { data: others }] = await Promise.all([
        getProduct(id),
        getProducts({ per_page: "5" }),
    ]);

    if (!product) {
        notFound();
    }

    const related = others.filter((item) => item.id !== product.id).slice(0, 4);
    const { times, amount } = getInstallment(product.price);

    return (
        <main className="mx-auto max-w-6xl px-4 py-8">
            <nav className="text-xs text-muted">
                <Link href="/" className="hover:underline">
                    Home
                </Link>
                {" / "}
                <Link href="/catalogo" className="hover:underline">
                    Tênis
                </Link>
                {" / "}
                <span className="text-ink">{product.name}</span>
            </nav>

            <div className="mt-6 grid gap-10 lg:grid-cols-2">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-surface">
                    {product.image ? (
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            priority
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center text-sm text-muted">
                            Sem imagem
                        </div>
                    )}
                </div>

                <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                        {product.brand || product.category.name}
                    </p>
                    <h1 className="mt-1 text-3xl font-extrabold">{product.name}</h1>

                    <p className="mt-4 text-3xl font-bold">{formatPrice(product.price)}</p>
                    <p className="mt-1 text-sm text-muted">
                        ou {times}× {formatPrice(amount)} sem juros
                    </p>

                    <VariantSelector product={product} />
                </div>
            </div>

            <section className="mt-14">
                <h2 className="border-b pb-3 text-sm font-bold uppercase tracking-wide">
                    Descrição
                </h2>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted">
                    {product.description}
                </p>
            </section>

            {related.length > 0 && (
                <section className="mt-14">
                    <h2 className="mb-6 text-xl font-bold">Você também pode gostar</h2>
                    <div className="-mx-4 grid grid-cols-2 gap-x-1 gap-y-6 sm:mx-0 sm:gap-4 lg:grid-cols-4">
                        {related.map((item) => (
                            <ProductCard key={item.id} product={item} />
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}