"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({ error, retry }) {
    // O detalhe técnico vai para o console; o usuário vê só a mensagem amigável
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
            <h1 className="text-2xl font-extrabold">Não foi possível carregar a página</h1>
            <p className="mt-3 text-muted">
                Tivemos um problema do nosso lado. Aguarde um instante e tente de novo.
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <button
                    type="button"
                    onClick={() => retry()}
                    className="rounded-md bg-brand px-6 py-3 text-sm font-bold uppercase tracking-wide text-white"
                >
                    Tentar de novo
                </button>
                <Link
                    href="/"
                    className="rounded-md border px-6 py-3 text-sm font-bold uppercase tracking-wide hover:bg-surface"
                >
                    Ir para a Home
                </Link>
            </div>
        </main>
    );
}
