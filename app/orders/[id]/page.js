"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import PayButton from "@/components/PayButton";
import TestPaymentNotice from "@/components/TestPaymentNotice";

const STATUS_LABELS = {
    pending: "Aguardando pagamento",
    paid: "Pago",
    shipped: "Enviado",
    cancelled: "Cancelado",
};

// O Mercado Pago devolve o cliente com ?status=... na URL. Qualquer pessoa pode digitar
// isso, então serve só para escolher a mensagem: quem diz se está pago é o backend.
const RETURN_MESSAGES = {
    approved: "O Mercado Pago recebeu seu pagamento. Estamos confirmando, e o pedido será atualizado em instantes.",
    in_process: "Seu pagamento está em análise. O pedido será atualizado quando ela terminar.",
    pending: "Seu pagamento ainda não foi concluído. Se escolheu Pix, pague dentro do prazo.",
    rejected: "O pagamento foi recusado, e nada foi cobrado.",
};

export default function OrderPage() {
    const { id } = useParams();
    const returnStatus = useSearchParams().get("status");
    const { token, loaded } = useAuth();

    const [order, setOrder] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!loaded || !token) return;

        apiRequest(`/orders/${id}`, { token })
            .then((res) => setOrder(res.data))
            .catch((err) => {
                setError(
                    err.status === 403 || err.status === 404
                        ? "Pedido não encontrado."
                        : err.message
                );
            });
    }, [loaded, token, id]);

    if (!loaded) return null;

    if (!token) {
        return (
            <main className="mx-auto max-w-3xl p-6">
                <p className="text-muted">
                    Você precisa{" "}
                    <Link href="/login" className="underline">
                        entrar
                    </Link>{" "}
                    para ver este pedido.
                </p>
            </main>
        );
    }

    if (error) {
        return (
            <main className="mx-auto max-w-3xl p-6">
                <p className="text-red-400">{error}</p>
                <Link href="/orders" className="mt-4 inline-block underline">
                    Meus pedidos
                </Link>
            </main>
        );
    }

    if (!order) {
        return (
            <main className="mx-auto max-w-3xl p-6">
                <p className="text-muted">Carregando pedido...</p>
            </main>
        );
    }

    const isPending = order.status === "pending";
    const returnMessage = isPending ? RETURN_MESSAGES[returnStatus] : null;
    // Pagamento já enviado: esconde o botão para ninguém pagar duas vezes
    const canPay = isPending && !["approved", "in_process"].includes(returnStatus);

    return (
        <main className="mx-auto max-w-3xl p-6">
            <h1 className="text-2xl font-bold">Pedido #{order.id}</h1>
            <p className="mt-1 text-sm text-muted">
                {STATUS_LABELS[order.status] || order.status} ·{" "}
                {new Date(order.created_at).toLocaleDateString("pt-BR")}
            </p>

            {returnMessage && (
                <p role="status" className="mt-4 rounded-lg border bg-surface p-4 text-sm">
                    {returnMessage}
                </p>
            )}

            <ul className="mt-6 space-y-3">
                {order.items.map((item) => (
                    <li
                        key={item.id}
                        className="flex items-center justify-between gap-4 rounded-lg border p-4"
                    >
                        <div>
                            <p className="font-semibold">{item.product_name}</p>
                            <p className="text-sm text-muted">
                                Tamanho {item.size} · {item.color} · {item.quantity}x
                            </p>
                        </div>
                        <p className="shrink-0 whitespace-nowrap">
                            {formatPrice(item.price * item.quantity)}
                        </p>
                    </li>
                ))}
            </ul>

            <p className="mt-6 border-t pt-4 text-xl font-bold">
                Total: {formatPrice(order.total)}
            </p>

            {canPay && (
                <>
                    <TestPaymentNotice />
                    <PayButton orderId={order.id} />
                </>
            )}

            <div className="mt-6 flex gap-4 text-sm">
                <Link href="/orders" className="underline">
                    Meus pedidos
                </Link>
                <Link href="/catalogo" className="underline">
                    Continuar comprando
                </Link>
            </div>
        </main>
    );
}