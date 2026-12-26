import Link from "next/link";
import Icon from "@/components/Icons";

const COLUMNS = [
    {
        title: "Institucional",
        links: [
            { label: "Sobre nós", href: "#" },
            { label: "Nossas Lojas", href: "#" },
            { label: "Trabalhe Conosco", href: "#" },
            { label: "Blog", href: "#" },
        ],
    },
    {
        title: "Ajuda",
        links: [
            { label: "Central de Atendimento", href: "#" },
            { label: "Trocas e Devoluções", href: "#" },
            { label: "Prazo de Entrega", href: "#" },
            { label: "FAQ", href: "#" },
        ],
    },
    {
        title: "Políticas",
        links: [
            { label: "Política de Privacidade", href: "#" },
            { label: "Termos de Uso", href: "#" },
            { label: "Política de Cookies", href: "#" },
        ],
    },
    {
        title: "Minha Conta",
        links: [
            { label: "Meus Pedidos", href: "/orders" },
            { label: "Meus Favoritos", href: "#" },
            { label: "Meus Dados", href: "#" },
        ],
    },
];

const SOCIALS = [
    { name: "instagram", label: "Instagram" },
    { name: "twitter", label: "Twitter" },
    { name: "youtube", label: "YouTube" },
];

const chip =
    "rounded-md bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wide text-white";

export default function Footer() {
    return (
        <footer className="mt-16 bg-brand-dark text-sm text-white/70">
            <p className="bg-accent px-4 py-3 text-center font-semibold text-ink">
                Loja fictícia, criada como projeto de portfólio. Nenhum produto é vendido ou
                entregue, e os pagamentos são apenas de teste.
            </p>

            <div className="mx-auto max-w-6xl px-4 pt-14">
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
                    <div className="col-span-2 lg:col-span-1">
                        <p className="text-3xl font-extrabold tracking-tight text-white">
                            SOLELAB
                        </p>
                        <p className="mt-4 max-w-xs leading-relaxed">
                            Sua curadoria favorita de tênis e cultura sneaker. Conectando
                            pessoas e passos através do design e do conforto.
                        </p>
                    </div>

                    {COLUMNS.map((column) => (
                        <div key={column.title}>
                            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">
                                {column.title}
                            </h3>
                            <ul className="space-y-3">
                                {column.links.map((link) => (
                                    <li key={link.label}>
                                        <Link href={link.href} className="hover:text-white">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-12 flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <span>Pagamento:</span>
                        <span className={chip}>PIX</span>
                        <span className={chip}>VISA</span>
                        <span className={`${chip} !text-accent`}>MASTER</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <span>Segurança:</span>
                        <span className={chip}>SSL CRIPTOGRAFADO</span>
                    </div>
                </div>

                <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs">
                        © {new Date().getFullYear()} SOLELAB. Projeto de portfólio, sem fins comerciais.
                    </p>

                    <div className="flex gap-3">
                        {SOCIALS.map((social) => (
                            <a
                                key={social.name}
                                href="#"
                                aria-label={social.label}
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                            >
                                <Icon name={social.name} className="h-4 w-4" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}