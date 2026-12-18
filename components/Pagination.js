import Link from "next/link";
import { buildQuery } from "@/lib/query";

// Ex.: 1 ... 4 5 6 ... 12
function pagesToShow(current, last) {
    const wanted = new Set([1, last, current - 1, current, current + 1]);
    const pages = [...wanted]
        .filter((page) => page >= 1 && page <= last)
        .sort((a, b) => a - b);

    const result = [];

    pages.forEach((page, index) => {
        if (index > 0 && page - pages[index - 1] > 1) result.push("...");
        result.push(page);
    });

    return result;
}

export default function Pagination({ meta, current }) {
    const { current_page: page, last_page: last } = meta;

    if (last <= 1) return null;

    function href(target) {
        const query = buildQuery(current, { page: target > 1 ? String(target) : "" });
        return query ? `/catalogo?${query}` : "/catalogo";
    }

    const base = "flex h-10 min-w-10 items-center justify-center rounded-md border px-3 text-sm";

    return (
        <nav aria-label="Paginação" className="mt-10 flex items-center justify-center gap-2">
            {page > 1 ? (
                <Link href={href(page - 1)} className={base}>
                    ‹
                </Link>
            ) : (
                <span className={`${base} opacity-40`}>‹</span>
            )}

            {pagesToShow(page, last).map((item, index) =>
                item === "..." ? (
                    <span key={`gap-${index}`} className="px-1 text-muted">
                        …
                    </span>
                ) : (
                    <Link
                        key={item}
                        href={href(item)}
                        aria-current={item === page ? "page" : undefined}
                        className={`${base} ${item === page ? "border-brand bg-brand text-white" : "hover:border-gray-400"
                            }`}
                    >
                        {item}
                    </Link>
                )
            )}

            {page < last ? (
                <Link href={href(page + 1)} className={base}>
                    ›
                </Link>
            ) : (
                <span className={`${base} opacity-40`}>›</span>
            )}
        </nav>
    );
}