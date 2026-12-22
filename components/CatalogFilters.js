"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { buildQuery } from "@/lib/query";
import Icon from "@/components/Icons";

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
    const hasDraft =
        brands.length + sizes.length + colors.length > 0 ||
        minPrice !== "" ||
        maxPrice !== "";

    // Quantos filtros estão valendo (a faixa de preço conta como um)
    const appliedCount =
        toList(current.brand).length +
        toList(current.size).length +
        toList(current.color).length +
        (current.min_price || current.max_price ? 1 : 0);

    // Celular: o painel abre em tela cheia. No computador, "open" não muda nada.
    const [open, setOpen] = useState(false);
    const openButtonRef = useRef(null);
    const closeButtonRef = useRef(null);

    // Enquanto estiver aberto, a página de trás não rola
    useEffect(() => {
        if (!open) return;

        closeButtonRef.current?.focus();
        document.body.classList.add("max-lg:overflow-hidden");

        return () => document.body.classList.remove("max-lg:overflow-hidden");
    }, [open]);

    function closePanel() {
        setOpen(false);
        openButtonRef.current?.focus({ preventScroll: true });
    }

    // X: joga fora o rascunho e volta ao que está na URL
    function discardAndClose() {
        setBrands(toList(current.brand));
        setSizes(toList(current.size));
        setColors(toList(current.color));
        setMinPrice(current.min_price ?? "");
        setMaxPrice(current.max_price ?? "");
        closePanel();
    }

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
        closePanel();
    }

    function clearAll() {
        // Tela cheia: só limpa o rascunho; quem aplica é o botão Filtrar
        if (open) {
            setBrands([]);
            setSizes([]);
            setColors([]);
            setMinPrice("");
            setMaxPrice("");
            return;
        }

        navigate({ brand: "", size: "", color: "", min_price: "", max_price: "" });
    }

    return (
        <>
            {/* Celular: botão que abre o painel */}
            <button
                ref={openButtonRef}
                type="button"
                aria-expanded={open}
                onClick={() => setOpen(true)}
                className="w-full rounded-lg border py-3 text-sm font-semibold lg:hidden"
            >
                Filtros{appliedCount > 0 && ` (${appliedCount})`}
            </button>

            {/* Celular: tela cheia quando aberto. Computador (lg): sempre visível na lateral */}
            <form
                noValidate
                onSubmit={applyFilters}
                role={open ? "dialog" : undefined}
                aria-modal={open ? true : undefined}
                aria-label="Filtros"
                className={`${open ? "fixed inset-0 z-50 flex flex-col bg-white" : "hidden"
                    } lg:static lg:z-auto lg:block lg:rounded-lg lg:border`}
            >
                <div className="flex items-center justify-between border-b px-5 py-3 lg:hidden">
                    <h2 className="text-lg font-bold">Filtros</h2>
                    <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={discardAndClose}
                        aria-label="Fechar sem aplicar os filtros"
                        className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface"
                    >
                        <Icon name="close" />
                    </button>
                </div>

                {/* Só esta parte rola; o título e o botão Filtrar ficam parados */}
                <div className="flex-1 overflow-y-auto px-5 lg:overflow-visible">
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
                                className="w-full rounded-md border px-2 py-1.5 text-base lg:text-sm"
                            />
                            <span className="text-muted">–</span>
                            <input
                                type="number"
                                min="0"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                                placeholder={String(Math.ceil(filters.price.max))}
                                className="w-full rounded-md border px-2 py-1.5 text-base lg:text-sm"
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
                </div>

                <div className="space-y-3 border-t px-5 py-4 lg:border-t-0 lg:py-5">
                    <button
                        type="submit"
                        className="w-full rounded-md bg-brand py-3 text-sm font-semibold text-white lg:py-2"
                    >
                        Filtrar
                    </button>

                    {(open ? hasDraft : hasAppliedFilters) && (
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
        </>
    );
}