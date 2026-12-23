"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import { formatPrice, getInstallment } from "@/lib/format";

export default function CartPage() {
    const {
        items,
        loaded,
        totalItems,
        updateQuantity,
        removeItem,
        clearCart,
        totalPrice,
    } = useCart();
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
            <main className="mx-auto max-w-6xl px-4 py-8">
                <h1 className="text-3xl font-extrabold">Meu carrinho</h1>
                <p className="mt-4 text-muted">Seu carrinho está vazio.</p>
                <Link
                    href="/catalogo"
                    className="mt-6 inline-block rounded-md bg-brand px-6 py-3 text-sm font-bold uppercase tracking-wide text-white"
                >
                    Ver catálogo
                </Link>
            </main>
        );
    }

    const { times, amount } = getInstallment(totalPrice);

    return (
        <main className="mx-auto max-w-6xl px-4 py-8">
            <h1 className="text-3xl font-extrabold">
                Meu carrinho{" "}
                <span className="text-xl font-normal text-muted">
                    ({totalItems} {totalItems === 1 ? "item" : "itens"})
                </span>
            </h1>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
                <ul className="space-y-4">
                    {items.map((item) => (
                        <li key={item.variantId} className="flex gap-4 rounded-lg border p-4">
                            <Link
                                href={`/products/${item.productId}`}
                                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md bg-surface"
                            >
                                {item.image && (
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        sizes="96px"
                                        className="object-cover"
                                    />
                                )}
                            </Link>

                            <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                <div>
                                    <Link
                                        href={`/products/${item.productId}`}
                                        className="font-semibold hover:underline"
                                    >
                                        {item.name}
                                    </Link>
                                    <p className="mt-1 text-sm text-muted">
                                        Tamanho {item.size} · {item.color}
                                    </p>
                                    <button
                                        onClick={() => removeItem(item.variantId)}
                                        className="mt-2 text-sm text-muted underline hover:text-red-500"
                                    >
                                        Remover
                                    </button>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-2 sm:flex-nowrap sm:gap-6">
                                    <div className="flex items-center rounded-md border">
                                        <button
                                            onClick={() =>
                                                updateQuantity(item.variantId, item.quantity - 1)
                                            }
                                            className="h-9 w-9 hover:bg-surface" aria-label="Diminuir quantidade"
                                        >
                                            −
                                        </button>
                                        <span className="w-8 text-center text-sm">
                                            {item.quantity}
                                        </span>
                                        <button
                                            onClick={() =>
                                                updateQuantity(item.variantId, item.quantity + 1)
                                            }
                                            disabled={item.quantity >= item.stock}
                                            className="h-9 w-9 hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
                                            aria-label="Aumentar quantidade"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <p className="whitespace-nowrap font-bold sm:w-28 sm:text-right">
                                        {formatPrice(item.price * item.quantity)}
                                    </p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>

                <aside className="h-fit rounded-lg border p-5 lg:sticky lg:top-6">
                    <h2 className="text-lg font-bold">Resumo do pedido</h2>

                    <dl className="mt-4 space-y-2 text-sm">
                        <div className="flex justify-between">
                            <dt className="text-muted">Subtotal</dt>
                            <dd>{formatPrice(totalPrice)}</dd>
                        </div>
                        <div className="flex justify-between">
                            <dt className="text-muted">Frete</dt>
                            <dd className="text-muted">A calcular</dd>
                        </div>
                    </dl>

                    <div className="mt-4 flex justify-between border-t pt-4 text-lg font-bold">
                        <span>Total</span>
                        <span>{formatPrice(totalPrice)}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                        ou até {times}× de {formatPrice(amount)} sem juros
                    </p>

                    {authLoaded && user && (
                        <button
                            onClick={handleCheckout}
                            disabled={submitting}
                            className="mt-5 w-full rounded-md bg-brand py-3.5 text-sm font-bold uppercase tracking-wide text-white disabled:opacity-40"
                        >
                            {submitting ? "Finalizando..." : "Finalizar compra"}
                        </button>
                    )}

                    {authLoaded && !user && (
                        <p className="mt-5 text-sm text-muted">
                            Para finalizar a compra,{" "}
                            <Link href="/login" className="font-semibold underline">
                                entre
                            </Link>{" "}
                            ou{" "}
                            <Link href="/register" className="font-semibold underline">
                                crie uma conta
                            </Link>
                            . Seu carrinho será mantido.
                        </p>
                    )}

                    {errors.length > 0 && (
                        <ul className="mt-4 space-y-1 text-sm text-red-500">
                            {errors.map((message, i) => (
                                <li key={i}>{message}</li>
                            ))}
                        </ul>
                    )}

                    <Link
                        href="/catalogo"
                        className="mt-4 block text-center text-sm text-muted underline"
                    >
                        Continuar comprando
                    </Link>
                </aside>
            </div>
        </main>
    );
}