"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

const NAV_LINKS = [
    { label: "Masculino" },
    { label: "Feminino" },
    { label: "Marcas" },
    { label: "Lançamentos" },
    { label: "Outlet", accent: true },
];

export default function Header() {
    const { totalItems } = useCart();
    const { user, loaded, logout } = useAuth();

    return (
        <header className="border-b">
            <div className="bg-brand py-2 text-center text-xs text-white">
                Frete grátis em compras acima de R$ 599
            </div>

            <div className="mx-auto grid max-w-6xl grid-cols-3 items-center px-4 py-4">
                <div className="hidden md:block">
                    <input
                        type="search"
                        placeholder="Buscar produtos"
                        className="w-48 rounded-md border px-3 py-1.5 text-sm"
                    />
                </div>

                <Link
                    href="/"
                    className="col-start-2 justify-self-center text-2xl font-extrabold tracking-tight"
                >
                    SOLELAB
                </Link>

                <div className="col-start-3 flex items-center justify-end gap-4 text-sm">
                    {loaded &&
                        (user ? (
                            <>
                                <Link href="/orders" className="hover:underline">
                                    Meus pedidos
                                </Link>
                                <span className="hidden text-muted sm:inline">
                                    Olá, {user.name.split(" ")[0]}
                                </span>
                                <button onClick={logout} className="text-muted hover:underline">
                                    Sair
                                </button>
                            </>
                        ) : (
                            <Link href="/login" className="hover:underline">
                                Entrar
                            </Link>
                        ))}

                    <Link href="/cart" className="flex items-center gap-2 font-medium">
                        Carrinho
                        {totalItems > 0 && (
                            <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-white">
                                {totalItems}
                            </span>
                        )}
                    </Link>
                </div>
            </div>

            <nav>
                <ul className="mx-auto flex max-w-6xl items-center justify-center gap-8 px-4 pb-3 text-sm font-medium">
                    {NAV_LINKS.map((link) => (
                        <li key={link.label}>
                            <Link
                                href="/"
                                className={link.accent ? "text-accent" : "hover:text-muted"}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}