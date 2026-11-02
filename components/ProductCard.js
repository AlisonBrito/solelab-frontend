import Link from "next/link";
import { formatPrice } from "@/lib/format";

export default function ProductCard({ product }) {
    return (
        <Link href={`/products/${product.id}`} className="group block">
            <div className="flex aspect-square items-center justify-center rounded-lg bg-surface text-sm text-muted transition group-hover:bg-gray-200">
                Sem imagem
            </div>

            <div className="mt-3">
                <p className="text-xs uppercase tracking-wide text-muted">
                    {product.category.name}
                </p>
                <h2 className="mt-1 line-clamp-2 text-sm font-semibold">
                    {product.name}
                </h2>
                <p className="mt-2 font-bold">{formatPrice(product.price)}</p>
            </div>
        </Link>
    );
}