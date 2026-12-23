"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import { formatPrice } from "@/lib/format";

const STATUS_LABELS = {
    pending: "Aguardando pagamento",
    paid: "Pago",
    shipped: "Enviado",
    cancelled: "Cancelado",
};

export default function OrdersPage() {
    const { token, loaded } = useAuth();

    const [orders, setOrders] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!loaded || !token) return;

        apiRequest("/orders", { token })
            .then((res) => setOrders(res.data))
            .catch((err) => setError(err.message));
    }, [loaded, token]);

    if (!loaded) return null;

    if (!token) {
        return (
            <main className="mx-auto max-w-3xl p-6">
                <p className="text-muted">
                    Você precisa{" "}
                    <Link href="/login" className="underline">
                        entrar
                    </Link>{" "}
                    para ver seus pedidos.
                </p>
            </main>
        );
    }

    return (
        <main className="mx-auto max-w-3xl p-6">
            <h1 className="mb-6 text-2xl font-bold">Meus pedidos</h1>

            {error && <p className="text-red-400">{error}</p>}
            {!orders && !error && <p className="text-muted">Carregando...</p>}

            {orders && orders.length === 0 && (
                <p className="text-muted">Você ainda não fez nenhum pedido.</p>
            )}

            {orders && orders.length > 0 && (
                <ul className="space-y-3">
                    {orders.map((order) => (
                        <li key={order.id}>
                            <Link
                                href={`/orders/${order.id}`}
                                className="flex items-center justify-between gap-4 rounded-lg border p-4 hover:border-gray-400"
                            >
                                <div>
                                    <p className="font-semibold">Pedido #{order.id}</p>
                                    <p className="text-sm text-muted">
                                        {STATUS_LABELS[order.status] || order.status} ·{" "}
                                        {new Date(order.created_at).toLocaleDateString("pt-BR")}
                                    </p>
                                </div>
                                <p className="shrink-0 whitespace-nowrap">{formatPrice(order.total)}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}