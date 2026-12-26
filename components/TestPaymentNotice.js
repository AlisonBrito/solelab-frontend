// Dados públicos de teste do Mercado Pago: não são de um cartão real
const TEST_CARD = [
    { label: "Número", value: "5480 8328 0103 3311" },
    { label: "Validade", value: "11/30" },
    { label: "Código de segurança", value: "123" },
    { label: "Nome no cartão", value: "APRO" },
    { label: "CPF", value: "12345678909" },
];

export default function TestPaymentNotice() {
    return (
        <section
            aria-labelledby="test-payment-title"
            className="mt-6 rounded-lg border border-l-4 border-l-accent bg-surface p-4 text-sm"
        >
            <h2 id="test-payment-title" className="font-bold">
                Pagamento de teste
            </h2>
            <p className="mt-1 text-muted">
                Esta loja é um projeto de portfólio, e nada é cobrado. Não use um cartão
                real: na tela do Mercado Pago, escolha cartão e preencha com estes dados.
            </p>

            <dl className="mt-3 space-y-1">
                {TEST_CARD.map(({ label, value }) => (
                    <div key={label} className="flex flex-wrap gap-x-2">
                        <dt className="text-muted">{label}:</dt>
                        <dd className="font-semibold">{value}</dd>
                    </div>
                ))}
            </dl>

            <p className="mt-3 text-muted">
                Apareceu o erro “uma das partes é de teste”? Sua conta do Mercado Pago está
                aberta neste navegador. Abra a SoleLab em uma janela anônima e pague sem
                entrar no Mercado Pago.
            </p>
        </section>
    );
}
