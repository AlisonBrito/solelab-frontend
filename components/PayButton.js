"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";

export default function PayButton({ orderId }) {
    const { token } = useAuth();

    const [opening, setOpening] = useState(false);
    const [error, setError] = useState(null);

    // Se o cliente usar o "voltar" do navegador, a página reaparece como estava;
    // aqui o botão volta a funcionar
    useEffect(() => {
        function handlePageShow(event) {
            if (event.persisted) setOpening(false);
        }

        window.addEventListener("pageshow", handlePageShow);
        return () => window.removeEventListener("pageshow", handlePageShow);
    }, []);

    async function handlePay() {
        setError(null);
        setOpening(true);

        try {
            const { checkout_url } = await apiRequest(`/orders/${orderId}/payment`, {
                method: "POST",
                token,
            });

            // O router.push só serve para páginas do nosso site; para sair dele, usamos isto
            window.location.href = checkout_url;
        } catch (err) {
            setError(err.message);
            setOpening(false);
        }
    }

    return (
        <div className="mt-6">
            <button
                type="button"
                onClick={handlePay}
                disabled={opening}
                className="w-full rounded-md bg-brand px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white disabled:opacity-40 sm:w-auto"
            >
                {opening ? "Abrindo o pagamento..." : "Pagar com Mercado Pago"}
            </button>
            <p className="mt-2 text-xs text-muted">
                Você será levado ao site do Mercado Pago. Ambiente de teste: não use um cartão real.
            </p>
            {error && (
                <p role="alert" className="mt-3 text-sm text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}
