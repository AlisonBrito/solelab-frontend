import Link from "next/link";

export const metadata = {
    title: "Página não encontrada | SoleLab",
};

export default function NotFound() {
    return (
        <main className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
            <p className="text-7xl font-extrabold text-accent">404</p>

            <h1 className="mt-4 text-2xl font-extrabold">Página não encontrada</h1>
            <p className="mt-3 text-muted">
                O endereço pode estar errado, ou o produto pode ter saído do catálogo.
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                    href="/catalogo"
                    className="rounded-md bg-brand px-6 py-3 text-sm font-bold uppercase tracking-wide text-white"
                >
                    Ver catálogo
                </Link>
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
