"use client";

import { useRouter } from "next/navigation";
import Icon from "@/components/Icons";

/**
 * className: onde e quando o formulário aparece (cada lugar que usa decide).
 * autoFocus: já abre com o cursor no campo (útil no celular).
 * onSearch: chamado depois de buscar, para quem usa poder fechar a barra.
 */
export default function HeaderSearch({ className = "", autoFocus = false, onSearch }) {
    const router = useRouter();

    function handleSubmit(event) {
        event.preventDefault();

        const term = new FormData(event.currentTarget).get("q")?.toString().trim();

        router.push(term ? `/catalogo?q=${encodeURIComponent(term)}` : "/catalogo");
        onSearch?.();
    }

    return (
        <form
            onSubmit={handleSubmit}
            role="search"
            className={`items-center gap-2 rounded-md border border-ink px-3 py-2 ${className}`}
        >
            <button type="submit" aria-label="Buscar" className="flex">
                <Icon name="search" className="h-4 w-4" />
            </button>
            <input
                type="search"
                name="q"
                maxLength={100}
                autoFocus={autoFocus}
                placeholder="Encontre na Solelab"
                className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted xl:w-40"
            />
        </form>
    );
}
