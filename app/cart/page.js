"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";

export default function CartPage() {
    const { items, loaded, updateQuantity, removeItem, clearCart, totalPrice } =
        useCart();
    const { user, token, loaded: authLoaded } = useAuth();
    const router = useRouter();

    const [submitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState([]);

    async function handleCheckout() {
        setErrors([]);
        setSubmitting(true);

        try {
            const res = await apiRequest("/orders", {
                method: "POST",
                token,
                body: {
                    items: items.map((item) => ({
                        product_variant_id: item.variantId,
                        quantity: item.quantity,
                    })),
                },
            });

            clearCart();
            router.push(`/orders/${res.data.id}`);
        } catch (err) {
            if (err.status === 401) {
                setErrors(["Sua sessão expirou. Entre novamente."]);
            } else {
                const messages = Object.values(err.errors || {}).flat();
                setErrors(messages.length > 0 ? messages : [err.message]);
            }
            setSubmitting(false);
        }
    }

    // Evita piscar "carrinho vazio" antes de ler o localStorage
    if (!loaded) return null;

    if (items.length === 0) {
        return (
            <main className="mx-auto max-w-4xl p-6">
                <h1 className="text-2xl font-bold">Meu carrinho</h1>
                <p className="mt-4 text-gray-400">Seu carrinho está vazio.</p>
                <Link href="/" className="mt-4 inline-block underline">
                    Ver catálogo
                </Link>
            </main>
        );
    }

    return (
        <main className="mx-auto max-w-4xl p-6">
            <h1 className="mb-6 text-2xl font-bold">Meu carrinho</h1>

            <ul className="space-y-4">
                {items.map((item) => (
                    <li
                        key={item.variantId}
                        className="flex items-center justify-between gap-4 rounded-lg border p-4"
                    >
                        <div>
                            <Link
                                href={`/products/${item.productId}`}
                                className="font-semibold hover:underline"
                            >
                                {item.name}
                            </Link>
                            <p className="text-sm text-gray-400">
                                Tamanho {item.size} · {item.color}
                            </p>
                            <p className="mt-1 text-sm">R$ {item.price.toFixed(2)}</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                                className="h-8 w-8 rounded-md border hover:border-gray-400"
                            >
                                −
                            </button>
                            <span className="w-6 text-center">{item.quantity}</span>
                            <button
                                onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                                disabled={item.quantity >= item.stock}
                                className="h-8 w-8 rounded-md border hover:border-gray-400 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                +
                            </button>
                            <button
                                onClick={() => removeItem(item.variantId)}
                                className="ml-2 text-sm text-red-400 hover:underline"
                            >
                                Remover
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            <div className="mt-8 border-t pt-6">
                <div className="flex items-center justify-between">
                    <p className="text-xl font-bold">Total: R$ {totalPrice.toFixed(2)}</p>

                    {authLoaded && user && (
                        <button
                            onClick={handleCheckout}
                            disabled={submitting}
                            className="rounded-md bg-brand px-6 py-3 font-semibold text-white disabled:opacity-40"
                        >
                            {submitting ? "Finalizando..." : "Finalizar compra"}
                        </button>
                    )}
                </div>

                {authLoaded && !user && (
                    <p className="mt-4 text-sm text-gray-400">
                        Para finalizar a compra,{" "}
                        <Link href="/login" className="underline">
                            entre
                        </Link>{" "}
                        ou{" "}
                        <Link href="/register" className="underline">
                            crie uma conta
                        </Link>
                        . Seu carrinho será mantido.
                    </p>
                )}

                {errors.length > 0 && (
                    <ul className="mt-4 space-y-1 text-sm text-red-400">
                        {errors.map((message, i) => (
                            <li key={i}>{message}</li>
                        ))}
                    </ul>
                )}
            </div>
        </main>
    );
}