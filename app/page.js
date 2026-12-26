import Image from "next/image";
import Link from "next/link";
import { getProducts, getFilters } from "@/lib/api";
import { formatPrice, getInstallment } from "@/lib/format";
import { publicAsset } from "@/lib/assets";

const IMG = "images/home";

// TEXTOS DE EXEMPLO (vieram do design): ajuste para as regras reais da loja
const BENEFITS = [
  "Compre no site e retire em loja",
  "Frete grátis - confira as regras",
  "Ganhe 5% off - pagamento via Pix",
];

const CATEGORIES = [
  { label: "Tênis", href: "/catalogo", file: "categoria-tenis.png" },
  { label: "Roupas", href: "#", file: "categoria-roupas.png" },
  { label: "Acessórios", href: "#", file: "categoria-acessorios.png" },
  { label: "Outlet", href: "#", file: "categoria-outlet.png" },
];

// EXEMPLOS: troque por avaliações reais de clientes antes de publicar a loja
const TESTIMONIALS = [
  {
    name: "Mateus Silva",
    city: "São Paulo - SP",
    text: "Entrega rápida e o tênis veio perfeito. A caixa chegou impecável, com certeza vou comprar mais vezes.",
  },
  {
    name: "Mariana Costa",
    city: "Rio de Janeiro - RJ",
    text: "Ótima curadoria de sneakers, sempre com os lançamentos mais disputados. O atendimento me ajudou com o tamanho.",
  },
  {
    name: "Lucas Oliveira",
    city: "Belo Horizonte - MG",
    text: "Comprei um New Balance e fiquei muito satisfeito. O site é fácil de usar e a compra foi tranquila.",
  },
];

// EXEMPLOS: ajuste para as políticas reais da loja
const FAQ = [
  {
    question: "Qual o prazo de entrega?",
    answer:
      "O prazo é informado antes de você finalizar a compra e depende da sua região.",
  },
  {
    question: "Como funciona a troca ou devolução?",
    answer:
      "Você pode solicitar a troca ou a devolução pela Central de Atendimento, dentro do prazo previsto na política da loja e no Código de Defesa do Consumidor.",
  },
  {
    question: "Os produtos são originais?",
    answer:
      "Sim. Trabalhamos apenas com produtos originais, de marcas e distribuidores autorizados.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "Aceitamos Pix e cartões de crédito, com parcelamento em até 10x sem juros (parcela mínima de R$ 100).",
  },
  {
    question: "Como acompanho meu pedido?",
    answer:
      "Acesse “Meus pedidos” na sua conta para ver o status de cada compra.",
  },
  {
    question: "Vocês têm loja física?",
    answer: "Em breve divulgaremos os endereços das nossas lojas.",
  },
];

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
}

function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>
  );
}

function DropCard({ product }) {
  const { times, amount } = getInstallment(product.price);

  return (
    <Link
      href={`/products/${product.id}`}
      className="group block overflow-hidden rounded-lg bg-surface shadow-sm transition hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
        {product.image && (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 640px) 33vw, 100vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        )}
        {product.brand && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide">
            {product.brand}
          </span>
        )}
      </div>

      <div className="p-4 text-center">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-bold uppercase">
          {product.name}
        </h3>
        <p className="mt-2 font-extrabold">{formatPrice(product.price)}</p>
        <p className="text-xs uppercase text-muted">
          {times}x {formatPrice(amount)}
        </p>
      </div>
    </Link>
  );
}

function BestsellerCard({ product }) {
  const { times, amount } = getInstallment(product.price);

  return (
    <Link
      href={`/products/${product.id}`}
      className="group block overflow-hidden rounded-lg bg-surface"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        {product.image && (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 640px) 33vw, 100vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        )}
      </div>

      <div className="p-4">
        <p className="text-sm text-muted">{product.brand}</p>
        <h3 className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-bold uppercase">
          {product.name}
        </h3>
        <p className="mt-2 text-sm font-bold">
          {formatPrice(product.price)}{" "}
          <span className="font-normal">no pix à vista</span>
        </p>
        <p className="text-xs uppercase text-muted">
          {times}x {formatPrice(amount)}
        </p>
      </div>
    </Link>
  );
}

export default async function HomePage() {
  const [heroResult, dropsResult, bestsellersResult, brandResult, filters] =
    await Promise.all([
      getProducts({ q: "air force", per_page: "1" }),
      getProducts({ sort: "newest", per_page: "3" }),
      getProducts({ sort: "relevance", per_page: "3" }),
      getProducts({ brand: "New Balance", per_page: "1" }),
      getFilters(),
    ]);

  const heroProduct = heroResult.data[0];
  const brandProduct = brandResult.data[0];
  const drops = dropsResult.data;
  const bestsellers = bestsellersResult.data;

  // Imagens do design: usa o arquivo de /public se existir, senão um fallback
  const heroImage = publicAsset(`${IMG}/hero-air-force.png`);
  const bannerImage = publicAsset(`${IMG}/banner-new-balance.png`) ?? brandProduct?.image ?? null;

  const categories = CATEGORIES.map((category) => ({
    ...category,
    image:
      publicAsset(`${IMG}/${category.file}`) ??
      (category.label === "Tênis" ? (drops[0]?.image ?? null) : null),
  }));

  const brands = filters.brands.map(({ brand }) => ({
    brand,
    logo: publicAsset(`${IMG}/marca-${slugify(brand)}.png`),
  }));

  return (
    <main>
      {/* Banner principal */}
      <section
        className="overflow-hidden text-white"
        style={{
          background:
            "radial-gradient(ellipse at 50% 20%, #2a5bd7 0%, #1a3a8f 45%, #0f2260 100%)",
        }}
      >
        <Container className="grid min-h-[420px] items-center gap-6 py-10 md:min-h-[560px] md:grid-cols-[1fr_1.8fr_1fr]">
          <h1 className="text-5xl font-extrabold leading-tight md:text-6xl">
            AIR
            <br />
            FORCE ONE
          </h1>

          <div className="relative h-72 w-full md:h-[500px]">
            {heroImage ? (
              <Image
                src={heroImage}
                alt="Tênis Nike Air Force 1"
                fill
                loading="eager"
                sizes="(min-width: 768px) 55vw, 90vw"
                className="object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]" />
            ) : heroProduct?.image ? (
              <Image
                src={heroProduct.image}
                alt={heroProduct.name}
                fill
                loading="eager"
                sizes="(min-width: 768px) 55vw, 90vw"
                className="rounded-2xl object-cover"
              />
            ) : null}
          </div>

          <div className="md:text-center">
            <p className="max-w-xs text-white/90 md:mx-auto">
              Um clássico reinventado para acompanhar cada passo com conforto e
              estilo
            </p>
            <Link
              href={heroProduct ? `/products/${heroProduct.id}` : "/catalogo"}
              className="mt-6 inline-block rounded-md bg-white px-8 py-3 text-sm font-bold uppercase tracking-wide text-brand"
            >
              Comprar agora
            </Link>
          </div>
        </Container>
      </section>

      {/* Faixa de benefícios */}
      <div className="bg-brand-dark text-white">
        <Container className="grid gap-2 py-4 text-center text-xs font-bold uppercase tracking-wide md:grid-cols-3">
          {BENEFITS.map((benefit) => (
            <p key={benefit}>{benefit}</p>
          ))}
        </Container>
      </div>

      {/* Drops */}
      <section
        style={{
          background:
            "linear-gradient(to bottom, #12214a 0%, #3b4a78 22%, #f4f5f7 45%)",
        }}
      >
        <Container className="py-12">
          <h2 className="text-2xl font-extrabold uppercase text-white">
            Drops disponíveis
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {drops.map((product) => (
              <DropCard key={product.id} product={product} />
            ))}
          </div>

          <Link
            href="/catalogo?sort=newest"
            className="mt-6 inline-block text-sm underline"
          >
            Ver todos
          </Link>
        </Container>
      </section>

      {/* Marcas */}
      <Container className="flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-extrabold">Marcas</h2>

        <ul className="flex flex-wrap items-center gap-4">
          {brands.map(({ brand, logo }) => (
            <li key={brand}>
              <Link
                href={`/catalogo?brand=${encodeURIComponent(brand)}`}
                title={brand}
                aria-label={brand}
                className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-surface text-sm font-extrabold uppercase transition hover:ring-2 hover:ring-ink"
              >
                {logo ? (
                  <Image
                    src={logo}
                    alt={brand}
                    fill
                    sizes="64px"
                    className="object-contain p-3"
                  />
                ) : (
                  brand.slice(0, 2)
                )}
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      {/* Banner de marca (de ponta a ponta) */}
      <Link
        href="/catalogo?brand=New%20Balance"
        className="group relative block h-72 overflow-hidden bg-brand-dark md:h-[420px]"
      >
        {bannerImage && (
          <Image
            src={bannerImage}
            alt=""
            fill
            sizes="100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        <div className="absolute inset-x-0 bottom-0">
          <Container className="flex items-center justify-between pb-6 text-white">
            <p className="text-3xl font-extrabold uppercase md:text-4xl">
              New Balance
            </p>
            <span aria-hidden="true" className="text-3xl">
              →
            </span>
          </Container>
        </div>
      </Link>

      {/* Categorias */}
      <Container className="py-12">
        <div className="grid overflow-hidden rounded-3xl bg-brand-dark sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.label}
              href={category.href}
              className="group relative flex h-64 items-end justify-center overflow-hidden bg-white/10 pb-8 lg:h-[520px]"
            >
              {category.image && (
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="relative text-2xl font-extrabold uppercase text-white">
                {category.label}
              </span>
            </Link>
          ))}
        </div>
      </Container>

      {/* Mais vendidos (ainda sem dados de venda: usa a ordem padrão) */}
      <Container className="py-8">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl font-extrabold">Mais vendidos</h2>
          <Link href="/catalogo" className="text-sm font-semibold underline">
            Ver todos
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {bestsellers.map((product) => (
            <BestsellerCard key={product.id} product={product} />
          ))}
        </div>
      </Container>

      {/* Depoimentos */}
      <section className="mt-12 bg-surface">
        <Container className="py-14">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              Feedback da comunidade
            </p>
            <h2 className="mt-1 text-3xl font-extrabold">
              O que nossos clientes dizem
            </h2>
          </div>

          <p className="mt-2 text-center text-sm text-muted">
            Depoimentos fictícios, usados só para demonstrar o layout.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="rounded-lg bg-white p-5 shadow-sm"
              >
                <p className="text-amber-400" aria-label="5 de 5 estrelas">
                  ★★★★★
                </p>
                <blockquote className="mt-3 text-sm leading-relaxed text-muted">
                  “{item.text}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-white"
                  >
                    {item.name[0]}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">
                      {item.name}
                    </span>
                    <span className="block text-xs text-muted">
                      {item.city}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Perguntas frequentes */}
      <section className="bg-surface">
        <Container className="pb-16">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                Dúvidas comuns
              </p>
              <h2 className="mt-1 text-3xl font-extrabold">
                Perguntas Frequentes
              </h2>
            </div>

            {FAQ.map((item, index) => (
              <details
                key={item.question}
                open={index === 0}
                className="group rounded-lg border-b px-5 py-4 open:bg-white open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="text-xl transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}