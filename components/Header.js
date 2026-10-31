"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
    const { totalItems } = useCart();
    const { user, loaded, logout } = useAuth();

    return (
        <header className="border-b border-gray-800">
            <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
                <Link href="/" className="text-xl font-bold tracking-tight">
                    SOLELAB
                </Link>

                <div className="flex items-center gap-3">
                    {loaded &&
                        (user ? (
                            <>
                                <span className="text-sm text-gray-400">
                                    Olá, {user.name.split(" ")[0]}
                                </span>
                                <button
                                    onClick={logout}
                                    className="text-sm text-gray-400 hover:underline"
                                >
                                    Sair
                                </button>
                            </>
                        ) : (
                            <Link href="/login" className="text-sm hover:underline">
                                Entrar
                            </Link>
                        ))}

                    <Link
                        href="/cart"
                        className="rounded-md border px-4 py-2 text-sm hover:border-gray-400"
                    >
                        Carrinho
                        {totalItems > 0 && (
                            <span className="ml-2 rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-black">
                                {totalItems}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </header>
    );
}