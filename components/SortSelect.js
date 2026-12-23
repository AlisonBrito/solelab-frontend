"use client";

import { useRouter, usePathname } from "next/navigation";
import { buildQuery } from "@/lib/query";

const OPTIONS = [
    { value: "relevance", label: "Mais relevantes" },
    { value: "price_asc", label: "Menor preço" },
    { value: "price_desc", label: "Maior preço" },
    { value: "newest", label: "Mais recentes" },
];

export default function SortSelect({ current }) {
    const router = useRouter();
    const pathname = usePathname();

    function handleChange(event) {
        const query = buildQuery(current, { sort: event.target.value, page: "" });
        router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    }

    return (
        <label className="flex items-center gap-2 text-sm text-muted">
            {/* No celular o texto some da tela, mas o leitor de tela ainda o lê */}
            <span className="max-sm:sr-only">Ordenar por:</span>
            <select
                value={current.sort ?? "relevance"}
                onChange={handleChange}
                className="rounded-md border bg-white px-2 py-1 font-semibold text-ink"
            >
                {OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </label>
    );
}