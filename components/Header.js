"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import Icon from "@/components/Icons";
import HeaderSearch from "@/components/HeaderSearch";
import MobileMenu from "@/components/MobileMenu";

const NAV_LINKS = [
    { label: "Masculino", href: "/catalogo" },
    { label: "Feminino", href: "#" },
    { label: "Kids", href: "#" },
    { label: "Outlet", href: "#", accent: true },
];

const iconButton =
    "relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface";

export default function Header() {
    const { totalItems } = useCart();
    const { user, loaded, logout } = useAuth();
    const pathname = usePathname();

    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    // Celular: barra de busca (lupa) e gaveta do menu (☰)
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // useCallback mantém a mesma função entre renderizações,
    // para o useEffect da gaveta não reiniciar à toa
    const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

    function openMobileMenu() {
        setSearchOpen(false);
        setMobileMenuOpen(true);
    }

    // Fecha o menu da conta quando o clique acontece fora dele
    useEffect(() => {
        function handleClick(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setMenuOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    function handleLogout() {
        setMenuOpen(false);
        logout();
    }

    return (
        <header>
            {/* Faixa superior */}
            {/* A partir de sm: (640 px) */}
            <div className="bg-brand-dark text-xs text-white hidden sm:block">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5">
                    <p className="uppercase">
                        <strong>Solelab :</strong>{" "}
                        <span className="text-white/80">
                            Sua curadoria favorita de tênis exclusivos
                        </span>
                    </p>

                    <a href="#" className="hidden items-center gap-1.5 sm:flex">
                        <Icon name="pin" className="h-4 w-4" />
                        Encontre produtos perto de você
                    </a>
                </div>
            </div>

            {/* Celular (< 640 px) */}
            <div className="bg-brand-dark text-xs text-white sm:hidden">
                <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-2.5">
                    <p className="uppercase">
                        <span className="text-white/80">
                            Curadoria de tênis exclusivos
                        </span>
                    </p>
                </div>
            </div>

            {/* Linha principal */}
            <div className="border-b">
                <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-3 sm:gap-4 sm:py-5">
                    {/* Coluna 1: ☰ e lupa (celular) + links institucionais (computador) */}
                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            aria-label="Abrir menu"
                            aria-expanded={mobileMenuOpen}
                            onClick={openMobileMenu}
                            className={`${iconButton} lg:hidden`}
                        >
                            <Icon name="menu" />
                        </button>

                        <button
                            type="button"
                            aria-label="Buscar"
                            aria-expanded={searchOpen}
                            onClick={() => setSearchOpen(!searchOpen)}
                            className={`${iconButton} xl:hidden`}
                        >
                            <Icon name="search" />
                        </button>

                        <div className="ml-2 hidden items-center gap-6 text-sm font-medium lg:flex">
                            <a href="#" className="flex items-center gap-2 hover:text-muted">
                                <Icon name="map" className="h-4 w-4" />
                                Nossas Lojas
                            </a>
                            <a href="#" className="flex items-center gap-2 hover:text-muted">
                                <Icon name="home" className="h-4 w-4" />
                                Seja um franqueado
                            </a>
                        </div>
                    </div>

                    <Link
                        href="/"
                        className="col-start-2 text-2xl font-extrabold tracking-tight sm:text-3xl"
                    >
                        SOLELAB
                    </Link>

                    <div className="col-start-3 flex items-center justify-end gap-1">
                        <HeaderSearch className="mr-3 hidden xl:flex" />

                        {/* Conta */}
                        <div ref={menuRef} className="relative">
                            {loaded && user ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => setMenuOpen((open) => !open)}
                                        aria-label="Minha conta"
                                        aria-expanded={menuOpen}
                                        className={iconButton}
                                    >
                                        <Icon name="user" />
                                    </button>

                                    {menuOpen && (
                                        <div className="absolute right-0 top-full z-20 mt-2 w-52 rounded-lg border bg-white p-2 shadow-lg">
                                            <p className="px-3 py-2 text-sm text-muted">
                                                Olá, {user.name.split(" ")[0]}
                                            </p>
                                            <Link
                                                href="/orders"
                                                onClick={() => setMenuOpen(false)}
                                                className="block rounded-md px-3 py-2 text-sm hover:bg-surface"
                                            >
                                                Meus pedidos
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={handleLogout}
                                                className="block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface"
                                            >
                                                Sair
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <Link href="/login" aria-label="Entrar" className={iconButton}>
                                    <Icon name="user" />
                                </Link>
                            )}
                        </div>

                        {/* Favoritos (ainda não existe) */}
                        <button
                            type="button"
                            disabled
                            title="Favoritos (em breve)"
                            aria-label="Favoritos (em breve)"
                            className={`${iconButton} cursor-not-allowed opacity-50 hover:bg-transparent max-sm:hidden`}
                        >
                            <Icon name="heart" />
                        </button>

                        {/* Carrinho */}
                        <Link href="/cart" aria-label="Carrinho" className={iconButton}>
                            <Icon name="bag" />
                            {totalItems > 0 && (
                                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-white">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </div>

            {/* Barra de busca do celular, aberta pela lupa */}
            {searchOpen && (
                <div className="border-b px-4 py-3 xl:hidden">
                    <HeaderSearch
                        className="flex"
                        autoFocus
                        onSearch={() => setSearchOpen(false)}
                    />
                </div>
            )}

            {/* Menu de categorias (no celular, os links ficam na gaveta) */}
            <nav className="hidden border-b bg-white lg:block">
                <ul className="mx-auto flex max-w-6xl items-center justify-center gap-10 px-4 py-4 text-sm font-semibold uppercase tracking-wide">
                    {NAV_LINKS.map((link) => (
                        <li key={link.label}>
                            <Link
                                href={link.href}
                                className={
                                    link.accent
                                        ? "text-accent"
                                        : pathname === link.href
                                            ? "text-ink"
                                            : "text-muted hover:text-ink"
                                }
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            <MobileMenu
                open={mobileMenuOpen}
                onClose={closeMobileMenu}
                links={NAV_LINKS}
                pathname={pathname}
                user={loaded ? user : null}
                onLogout={logout}
            />
        </header>
    );
}