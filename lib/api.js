const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getProducts(page = 1) {
    const res = await fetch(`${API_URL}/products?page=${page}`, {
        headers: { Accept: "application/json" },
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Falha ao carregar produtos");
    }

    return res.json();
}