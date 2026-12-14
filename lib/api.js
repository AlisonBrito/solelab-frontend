const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Só repassamos para a API os parâmetros que ela conhece
const PRODUCT_PARAMS = [
  "q",
  "brand",
  "size",
  "color",
  "min_price",
  "max_price",
  "sort",
  "page",
  "per_page",
];

export async function getProducts(params = {}) {
  const query = new URLSearchParams();

  for (const key of PRODUCT_PARAMS) {
    if (params[key]) query.set(key, params[key]);
  }

  const res = await fetch(`${API_URL}/products?${query}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Falha ao carregar produtos");
  }

  return res.json();
}

export async function getFilters() {
  const res = await fetch(`${API_URL}/filters`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Falha ao carregar filtros");
  }

  return res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${API_URL}/products/${id}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (res.status === 404) return null;

  if (!res.ok) {
    throw new Error("Falha ao carregar produto");
  }

  const json = await res.json();
  return json.data;
}

export async function apiRequest(path, { method = "GET", body, token } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const error = new Error(data?.message || "Erro inesperado");
    error.status = res.status;
    error.errors = data?.errors || {};
    throw error;
  }

  return data;
}