"use client";

import { useEffect } from "react";
import Link from "next/link";
import Icon from "@/components/Icons";

/**
 * Gaveta lateral do menu no celular (abaixo de 1024 px).
 *
 * Fica sempre na página, mas fechada ela está fora da tela (-translate-x-full),
 * invisível e "inert" (não recebe clique nem foco do teclado). Ao abrir, desliza
 * para dentro com a transição do CSS.
 */
export default function MobileMenu({ open, onClose, links, pathname, user, onLogout }) {
    // Enquanto estiver aberta: tecla Esc fecha e a página de trás não rola
    useEffect(() => {
        if (!open) return;

        function handleKey(event) {
            if (event.key === "Escape") onClose();
        }

        document.addEventListener("keydown", handleKey);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    const linkClass = "block rounded-md px-3 py-3 hover:bg-surface";

    return (
        <div
            inert={!open}
            className={`fixed inset-0 z-50 lg:hidden ${open ? "visible" : "invisible"}`}
        >
            {/* Fundo escuro: clicar nele fecha a gaveta */}
            <div
                onClick={onClose}
                className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"
                    }`}
            />

            {/* Painel */}
            <nav
                aria-label="Menu principal"
                className={`absolute inset-y-0 left-0 flex w-80 max-w-[85%] flex-col overflow-y-auto bg-white shadow-xl transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between border-b px-4 py-3">
                    <span className="text-xl font-extrabold tracking-tight">SOLELAB</span>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Fechar menu"
                        className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface"
                    >
                        <Icon name="close" />
                    </button>
                </div>

                {/* Categorias */}
                <ul className="border-b p-2 text-sm font-semibold uppercase tracking-wide">
                    {links.map((link) => (
                        <li key={link.label}>
                            <Link
                                href={link.href}
                                onClick={onClose}
                                className={`${linkClass} ${link.accent
                                    ? "text-accent"
                                    : pathname === link.href
                                        ? "text-ink"
                                        : "text-muted"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Conta */}
                <div className="border-b p-2 text-sm">
                    {user ? (
                        <>
                            <p className="px-3 py-2 text-muted">Olá, {user.name.split(" ")[0]}</p>
                            <Link href="/orders" onClick={onClose} className={linkClass}>
                                Meus pedidos
                            </Link>
                            <button
                                type="button"
                                onClick={() => {
                                    onClose();
                                    onLogout();
                                }}
                                className={`${linkClass} w-full text-left`}
                            >
                                Sair
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" onClick={onClose} className={linkClass}>
                                Entrar
                            </Link>
                            <Link href="/register" onClick={onClose} className={linkClass}>
                                Criar conta
                            </Link>
                        </>
                    )}
                </div>

                {/* Institucional */}
                <div className="p-2 text-sm text-muted">
                    <a href="#" className={`${linkClass} flex items-center gap-2`}>
                        <Icon name="map" className="h-4 w-4" />
                        Nossas Lojas
                    </a>
                    <a href="#" className={`${linkClass} flex items-center gap-2`}>
                        <Icon name="home" className="h-4 w-4" />
                        Seja um franqueado
                    </a>
                </div>
            </nav>
        </div>
    );
}
