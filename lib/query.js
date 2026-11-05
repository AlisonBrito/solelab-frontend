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