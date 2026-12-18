"use client";

import { useRouter } from "next/navigation";
import Icon from "@/components/Icons";

export default function HeaderSearch() {
    const router = useRouter();

    function handleSubmit(event) {
        event.preventDefault();

        const term = new FormData(event.currentTarget).get("q")?.toString().trim();

        router.push(term ? `/catalogo?q=${encodeURIComponent(term)}` : "/catalogo");
    }

    return (
        <form
            onSubmit={handleSubmit}
            role="search"
            className="mr-3 hidden items-center gap-2 rounded-md border border-ink px-3 py-2 xl:flex"
        >
            <button type="submit" aria-label="Buscar" className="flex">
                <Icon name="search" className="h-4 w-4" />
            </button>
            <input
                type="search"
                name="q"
                maxLength={100}
                placeholder="Encontre na Solelab"
                className="w-40 bg-transparent text-sm outline-none placeholder:text-muted"
            />
        </form>
    );
}