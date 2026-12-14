export function formatPrice(value) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(Number(value));
}

// Regra simples: parcela mínima de R$ 100, em até 10 vezes sem juros
export function getInstallment(price) {
    const value = Number(price);
    const times = Math.min(10, Math.max(1, Math.floor(value / 100)));
    return { times, amount: value / times };
}