export async function generateMetadata({ params }) {
    const { id } = await params;

    // O modelo "%s | SoleLab" só chega até orders/layout.js; "absolute" informa o título completo
    return { title: { absolute: `Pedido #${id} | SoleLab` } };
}

export default function OrderLayout({ children }) {
    return children;
}
