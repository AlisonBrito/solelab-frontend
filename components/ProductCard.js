import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

// Regra simples: parcela mínima de R$ 100, em até 10 vezes
function getInstallment(price) {
    const value = Number(price);
    const times = Math.min(10, Math.max(1, Math.floor(value / 100)));
    return { times, amount: value / times };
}

export default function ProductCard({ product, eager = false }) {
    const { times, amount } = getInstallment(product.price);

    return (
        <Link
            href={`/products/${product.id}`}
            className="group block overflow-hidden rounded-lg border bg-white transition hover:shadow-md"
        >
            <div className="relative aspect-[6/5] overflow-hidden bg-surface">
                {product.image ? (
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        loading={eager ? "eager" : "lazy"}
                        className="object-cover transition duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-sm text-muted">
                        Sem imagem
                    </div>
                )}
            </div>

            <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    {product.brand || product.category.name}
                </p>
                <h2 className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-semibold">
                    {product.name}
                </h2>
                <p className="mt-2 text-lg font-bold">{formatPrice(product.price)}</p>
                <p className="mt-1 text-xs text-muted">
                    ou {times}× {formatPrice(amount)} sem juros
                </p>
            </div>
        </Link>
    );
}