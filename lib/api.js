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