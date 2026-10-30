import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/api";
import VariantSelector from "@/components/VariantSelector";

export default async function ProductPage({ params }) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        notFound();
    }

    return (
        <main className="mx-auto max-w-4xl p-6">
            <Link href="/" className="text-sm text-gray-500 hover:underline">
                ← Voltar ao catálogo
            </Link>

            <div className="mt-6">
                <p className="text-sm text-gray-500">{product.category.name}</p>
                <h1 className="text-3xl font-bold">{product.name}</h1>
                <p className="mt-3 text-2xl">
                    R$ {Number(product.price).toFixed(2)}
                </p>
                <p className="mt-4 max-w-2xl text-gray-400">{product.description}</p>
            </div>

            <VariantSelector variants={product.variants} />
        </main>
    );
}