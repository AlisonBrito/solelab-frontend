const COLUMNS = [
    {
        title: "Institucional",
        links: ["Sobre a SoleLab", "Trabalhe conosco", "Blog"],
    },
    {
        title: "Ajuda",
        links: [
            "Central de ajuda",
            "Trocas e devoluções",
            "Prazos de entrega",
            "Fale conosco",
        ],
    },
    {
        title: "Categorias",
        links: ["Tênis", "Roupas", "Acessórios", "Outlet"],
    },
];

export default function Footer() {
    return (
        <footer className="mt-16 bg-brand-dark text-sm text-white/70">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
                <div>
                    <p className="text-xl font-extrabold text-white">SOLELAB</p>
                    <p className="mt-3">
                        Sneakers e vestuário de luxo, com entrega para todo o Brasil.
                    </p>
                </div>

                {COLUMNS.map((column) => (
                    <div key={column.title}>
                        <h3 className="mb-3 font-semibold text-white">{column.title}</h3>
                        <ul className="space-y-2">
                            {column.links.map((label) => (
                                <li key={label}>
                                    <a href="#" className="hover:text-white">
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="border-t border-white/10 py-4 text-center text-xs">
                © {new Date().getFullYear()} SoleLab. Todos os direitos reservados.
            </div>
        </footer>
    );
}