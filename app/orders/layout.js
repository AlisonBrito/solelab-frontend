// A página usa "use client" e não pode exportar metadata; por isso ela fica aqui
export const metadata = {
    title: "Meus pedidos",
    description: "Acompanhe os pedidos feitos na SoleLab.",
};

export default function OrdersLayout({ children }) {
    return children;
}
