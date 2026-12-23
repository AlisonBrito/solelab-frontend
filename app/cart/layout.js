// A página usa "use client" e não pode exportar metadata; por isso ela fica aqui
export const metadata = {
    title: "Meu carrinho",
    description: "Confira os itens do seu carrinho e finalize a compra.",
};

export default function CartLayout({ children }) {
    return children;
}
