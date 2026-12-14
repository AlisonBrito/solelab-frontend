const SORT_OPTIONS = ["relevance", "price_asc", "price_desc", "newest"];

// Junta os filtros atuais com as mudanças e devolve "brand=Nike&sort=price_asc".
// Valores vazios são ignorados, e é assim que um filtro é removido.
export function buildQuery(current, changes = {}) {
    const merged = { ...current, ...changes };
    const params = new URLSearchParams();

    for (const [key, value] of Object.entries(merged)) {
        if (value) params.set(key, value);
    }

    return params.toString();
}

// Se a URL repetir um parâmetro (?brand=A&brand=B), usa só o primeiro valor
function first(value) {
    return Array.isArray(value) ? value[0] : value;
}

function toText(value, maxLength) {
    const text = first(value);
    if (typeof text !== "string") return "";
    return text.trim().slice(0, maxLength);
}

function toNumber(value) {
    const text = first(value);
    if (typeof text !== "string" || text.trim() === "") return null;

    const number = Number(text);
    return Number.isFinite(number) && number >= 0 ? number : null;
}

// Recebe os parâmetros "crus" da URL e devolve só o que é válido
export function sanitizeParams(raw = {}) {
    const clean = {};

    const q = toText(raw.q, 100);
    if (q) clean.q = q;

    for (const key of ["brand", "size", "color"]) {
        const text = toText(raw[key], 200);
        if (text) clean[key] = text;
    }

    const sort = first(raw.sort);
    if (SORT_OPTIONS.includes(sort)) clean.sort = sort;

    let min = toNumber(raw.min_price);
    let max = toNumber(raw.max_price);

    // Mínimo maior que o máximo: inverte os dois
    if (min !== null && max !== null && min > max) {
        [min, max] = [max, min];
    }

    if (min !== null) clean.min_price = String(min);
    if (max !== null) clean.max_price = String(max);

    const page = Number.parseInt(first(raw.page), 10);
    if (Number.isInteger(page) && page > 1) clean.page = String(page);

    return clean;
}