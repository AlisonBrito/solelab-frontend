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

// Mensagens para erros que a API devolve em inglês ou sem explicação
const STATUS_MESSAGES = {
  401: "Sua sessão expirou. Entre novamente.",
  403: "Você não tem acesso a esta página.",
  404: "Não encontramos o que você procura.",
  429: "Muitas tentativas. Aguarde um pouco e tente de novo.",
};

export async function apiRequest(path, { method = "GET", body, token } = {}) {
  let res;

  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        Accept: "application/json",
        ...(body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    // O fetch só cai aqui quando não há resposta (API fora do ar ou sem internet)
    throw new Error(
      "Não foi possível conectar ao servidor. Tente de novo em instantes."
    );
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    // 422 é erro de validação: a API já explica em português
    const message =
      res.status === 422 ? data?.message : STATUS_MESSAGES[res.status];

    const error = new Error(
      message || "Algo deu errado. Tente de novo em instantes."
    );
    error.status = res.status;
    error.errors = data?.errors || {};
    throw error;
  }

  return data;
}
