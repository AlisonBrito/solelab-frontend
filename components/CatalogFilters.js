"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { buildQuery } from "@/lib/query";

const COLOR_HEX = {
    Preto: "#111827",
    Branco: "#ffffff",
    Cinza: "#9ca3af",
    Azul: "#2563eb",
    Vermelho: "#dc2626",
    Bege: "#e7e2d0",
};

const FILTER_KEYS = ["brand", "size", "color", "min_price", "max_price"];

function toList(value) {
    return value ? value.split(",") : [];
}

function Section({ title, children }) {
    return (
        <div className="border-b py-5">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide">
                {title}
            </h3>
            {children}
        </div>
    );
}

export default function CatalogFilters({ filters, current }) {
    const router = useRouter();
    const pathname = usePathname();

    // Rascunho: as escolhas ficam aqui até o clique em "Filtrar"
    const [brands, setBrands] = useState(toList(current.brand));
    const [sizes, setSizes] = useState(toList(current.size));
    const [colors, setColors] = useState(toList(current.color));
    const [minPrice, setMinPrice] = useState(current.min_price ?? "");
    const [maxPrice, setMaxPrice] = useState(current.max_price ?? "");

    const hasAppliedFilters = FILTER_KEYS.some((key) => current[key]);

    // Qualquer mudança de filtro volta para a página 1
    function navigate(changes) {
        const query = buildQuery(current, { ...changes, page: "" });
        router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    }

    function toggle(list, setList, value) {
        setList(
            list.includes(value)
                ? list.filter((item) => item !== value)
                : [...list, value]
        );
    }

    function applyFilters(event) {
        event.preventDefault();

        let min = minPrice;
        let max = maxPrice;

        // Se o mínimo ficou maior que o máximo, inverte os dois
        if (min !== "" && max !== "" && Number(min) > Number(max)) {
            [min, max] = [max, min];
        }

        navigate({
            brand: brands.join(","),
            size: sizes.join(","),
            color: colors.join(","),
            min_price: min,
            max_price: max,
        });
    }

    function clearAll() {
        navigate({ brand: "", size: "", color: "", min_price: "", max_price: "" });
    }

    return (
        <form noValidate onSubmit={applyFilters} className="rounded-lg border px-5">
            <Section title="Marcas">
                <ul className="space-y-2">
                    {filters.brands.map(({ brand, total }) => (
                        <li key={brand}>
                            <label className="flex cursor-pointer items-center justify-between text-sm">
                                <span className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={brands.includes(brand)}
                                        onChange={() => toggle(brands, setBrands, brand)}
                                        className="h-4 w-4 accent-brand"
                                    />
                                    {brand}
                                </span>
                                <span className="text-muted">({total})</span>
                            </label>
                        </li>
                    ))}
                </ul>
            </Section>

            <Section title="Tamanho">
                <div className="flex flex-wrap gap-2">
                    {filters.sizes.map((size) => {
                        const active = sizes.includes(size);

                        return (
                            <button
                                key={size}
                                type="button"
                                aria-pressed={active}
                                onClick={() => toggle(sizes, setSizes, size)}
                                className={`h-9 min-w-9 rounded-full border px-3 text-sm ${active
                                    ? "border-brand bg-brand text-white"
                                    : "hover:border-gray-400"
                                    }`}
                            >
                                {size}
                            </button>
                        );
                    })}
                </div>
            </Section>

            <Section title="Faixa de preço">
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        min="0"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        placeholder={String(Math.floor(filters.price.min))}
                        className="w-full rounded-md border px-2 py-1.5 text-sm"
                    />
                    <span className="text-muted">–</span>
                    <input
                        type="number"
                        min="0"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        placeholder={String(Math.ceil(filters.price.max))}
                        className="w-full rounded-md border px-2 py-1.5 text-sm"
                    />
                </div>
            </Section>

            <Section title="Cor">
                <div className="grid grid-cols-3 gap-3">
                    {filters.colors.map((color) => {
                        const active = colors.includes(color);

                        return (
                            <button
                                key={color}
                                type="button"
                                aria-pressed={active}
                                onClick={() => toggle(colors, setColors, color)}
                                className="flex flex-col items-center gap-1 text-xs"
                            >
                                <span
                                    className={`h-7 w-7 rounded-full border ${active ? "ring-2 ring-brand ring-offset-2" : ""
                                        }`}
                                    style={{ backgroundColor: COLOR_HEX[color] ?? "#d1d5db" }}
                                />
                                {color}
                            </button>
                        );
                    })}
                </div>
            </Section>

            <div className="space-y-3 py-5">
                <button
                    type="submit"
                    className="w-full rounded-md bg-brand py-2 text-sm font-semibold text-white"
                >
                    Filtrar
                </button>

                {hasAppliedFilters && (
                    <button
                        type="button"
                        onClick={clearAll}
                        className="w-full text-sm text-muted underline"
                    >
                        Limpar filtros
                    </button>
                )}
            </div>
        </form>
    );
}