import Image from "next/image";
import Link from "next/link";
import { formatPrice, getInstallment } from "@/lib/format";

export default function ProductCard({ product, eager = false }) {
    const { times, amount } = getInstallment(product.price);

    return (
        <Link
            href={`/products/${product.id}`}
            className="group block bg-white transition sm:overflow-hidden sm:rounded-lg sm:border sm:hover:shadow-md"
        >
            <div className="relative aspect-square overflow-hidden sm:aspect-[6/5] bg-surface">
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

            <div className="px-3 pb-2 pt-3 sm:p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    {product.brand || product.category.name}
                </p>
                <h2 className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-semibold">
                    {product.name}
                </h2>
                <p className="mt-1 text-base font-bold sm:mt-2 sm:text-lg">{formatPrice(product.price)}</p>
                <p className="mt-1 text-xs text-muted">
                    ou {times}× {formatPrice(amount)} sem juros
                </p>
            </div>
        </Link>
    );
}