# SoleLab

E-commerce de sneakers completo, do catálogo ao pagamento, criado como projeto de portfólio full stack.

**[Acesse o site](https://solelab-frontend.vercel.app)** · [Repositório da API](https://github.com/AlisonBrito/solelab-backend)

> A loja é fictícia: nada é vendido nem cobrado. A hospedagem gratuita desliga a API após 15 minutos sem visitas, então o primeiro acesso pode levar cerca de 1 minuto.

![Página inicial da SoleLab](docs/home.jpg)

## Sobre o projeto

Sou apaixonado por sneakers, e foi dessa paixão que saiu o tema da SoleLab. Criei o projeto para evoluir como desenvolvedor full stack, construindo um site que pudesse se tornar um produto vendável e que mostrasse meu trabalho a recrutadores da área em que tanto desejo entrar. Ele também abre uma sequência de novos projetos que estão por vir.

A parte mais difícil foram as validações do backend e, no geral, trabalhar com tecnologias novas para mim: PHP e os frameworks Laravel e Next.js. A SoleLab me deu uma visão ampla do que terei pela frente e me mostrou que nunca sabemos o bastante: sempre há mais a conhecer.

## Funcionalidades

- Catálogo com busca, filtros por marca, tamanho, cor e preço, ordenação e paginação
- Página de produto com escolha de cor e tamanho
- Carrinho, cadastro, login e histórico de pedidos
- Pagamento de teste pelo Mercado Pago, confirmado automaticamente
- Controle de estoque e cancelamento de pedidos não pagos
- Layout adaptado para celular

| Catálogo | Celular |
|---|---|
| ![Catálogo com filtros](docs/catalogo.jpg) | <img src="docs/celular.jpg" alt="Catálogo no celular" width="260"> |

![Página de produto](docs/produto.jpg)

## Faça uma compra de teste

1. Abra o [site](https://solelab-frontend.vercel.app) em uma **janela anônima**. O Mercado Pago recusa o pagamento de teste se a sua conta real estiver aberta no navegador.
2. Crie uma conta com dados fictícios ou entre com `alison@teste.com` / `senha12345`. Essa conta é compartilhada: outros visitantes veem os pedidos feitos nela.
3. Escolha um tênis, finalize o pedido e clique em **Pagar com Mercado Pago**.
4. Escolha cartão, sem entrar em nenhuma conta, e use estes dados de teste:

| Campo | Valor |
|---|---|
| Número | `5480 8328 0103 3311` |
| Validade | `11/30` |
| Código de segurança | `123` |
| Nome | `APRO` |
| CPF | `12345678909` |

5. Volte à página do pedido e atualize: ele aparece como **Pago**.

## Tecnologias

| Parte | Tecnologias | Hospedagem |
|---|---|---|
| Site | Next.js 16 (App Router), React 19, Tailwind CSS 4, JavaScript | Vercel |
| API | PHP 8.5, Laravel 13, Sanctum, Docker | Render |
| Banco | PostgreSQL | Neon |
| Pagamento | Mercado Pago (Checkout Pro, modo de teste) | |

```mermaid
flowchart LR
    U[Navegador] --> V[Site: Next.js na Vercel]
    V -->|catálogo| A[API: Laravel no Render]
    U -->|login, pedidos| A
    A --> B[(PostgreSQL no Neon)]
    A -->|cria e consulta a cobrança| M[Mercado Pago]
    U -->|paga| M
    M -->|webhook assinado| A
```

## Decisões técnicas

- **A URL guarda os filtros do catálogo.** Dá para compartilhar uma busca, usar o botão voltar e recarregar sem perder nada.
- **O catálogo é montado no servidor**, então o HTML já chega ao navegador com os produtos.
- **O site não envia preços.** Ele manda só a variante e a quantidade; a API calcula o total.
- **A página de retorno não confirma o pagamento.** Ela só escolhe a mensagem. Quem define se o pedido está pago é a API, pelo webhook.
- **Tela de espera para a API gratuita**, com esqueletos de carregamento e um aviso enquanto o servidor acorda.

As decisões sobre estoque, pagamento e segurança estão no [README da API](https://github.com/AlisonBrito/solelab-backend#decisões-técnicas).

## Como rodar

Você precisa do Node.js 20.9 ou superior e da [API](https://github.com/AlisonBrito/solelab-backend#como-rodar) rodando em `http://127.0.0.1:8000`.

```bash
git clone https://github.com/AlisonBrito/solelab-frontend.git
cd solelab-frontend
npm install
```

Crie um arquivo `.env.local` com:

```
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Depois, rode `npm run dev` e abra `http://localhost:3000`.

## Limitações e próximos passos

- O token de login fica no `localStorage`. Um cookie `httpOnly` protegeria melhor contra roubo por scripts maliciosos.
- As páginas Feminino, Kids e Outlet, os favoritos e as avaliações ainda não existem.

As marcas e imagens de produtos pertencem aos seus donos e aparecem aqui só para demonstração, sem vínculo com a SoleLab.

## Autor

**Alison Brito**: [github.com/AlisonBrito](https://github.com/AlisonBrito)
