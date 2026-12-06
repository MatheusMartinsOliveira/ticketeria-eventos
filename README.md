# EventFlow

Site da **EventFlow**, uma ticketeria premium para eventos exclusivos: concertos de gala, jantares degustação, experiências e muito mais. Este repositório é o **front-end**; a API está em [api-projeto-final](https://github.com/MatheusMartinsOliveira/api-projeto-final).

> Feito por Matheus Martins no curso Desenvolvendo Web Frontend.

🔗 **Site no ar:** [https://ticketeria-eventos.vercel.app/]

## Funcionalidades

**Para todos os visitantes**

- Lista de eventos com filtro por categoria
- Página de detalhe com data, local, preço e barra de ingressos vendidos
- Selos de **Encerrado** e **Esgotado**
- Cadastro e login

**Para clientes (logados)**

- Compra de ingressos (limite de 10 por evento)
- Página **Meus ingressos**

**Para administradores**

- Criar, editar e excluir eventos
- Criar categorias
- Painel de usuários: ver contas, promover ou rebaixar cargos e excluir contas

Os links e botões de administração só aparecem para admins, e a API valida o cargo em todas as rotas protegidas.

## Telas

| Rota                   | Descrição                   | Acesso                           |
| ---------------------- | --------------------------- | -------------------------------- |
| `/`                    | Lista de eventos com filtro | Público                          |
| `/eventos/[id]`        | Detalhe do evento e compra  | Público (comprar exige login)    |
| `/login`               | Entrar                      | Público                          |
| `/cadastro`            | Criar conta                 | Público                          |
| `/categorias`          | Lista de categorias         | Público (cadastro só para admin) |
| `/meus-ingressos`      | Ingressos do usuário        | Login                            |
| `/eventos/novo`        | Criar evento                | Admin                            |
| `/eventos/[id]/editar` | Editar evento               | Admin                            |
| `/usuarios`            | Administração de contas     | Admin                            |

## Tecnologias

- [Next.js](https://nextjs.org/) 16 (App Router)
- [React](https://react.dev/) 19
- CSS Modules
- Deploy no [Vercel](https://vercel.com/)

## Estrutura do projeto

```
app/                     # páginas (App Router)
components/              # Botao, Campo, Mensagem, CardEvento, FormEvento, Cabecalho...
lib/
  api.js                 # função base de requisição à API
  banco.js               # funções que chamam cada endpoint
  sessao.js              # token e dados do usuário no localStorage
  formatar.js            # formatação de data e preço
```

## Como rodar localmente

**Pré-requisito:** Node.js. A API precisa estar no ar (a de produção ou uma rodando localmente).

```bash
# 1. clonar e instalar
git clone [URL deste repositório]
cd ticketeria-eventos
npm install

# 2. criar o arquivo .env.local na raiz
echo "NEXT_PUBLIC_API_URL=https://api-eventflow.onrender.com" > .env.local

# 3. rodar
npm run dev
```

O site abre em `http://localhost:3000`.

### Variáveis de ambiente

| Variável              | Descrição                                                                      |
| --------------------- | ------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_API_URL` | URL da API, **sem barra no final** (ex.: `https://api-eventflow.onrender.com`) |

> Variáveis `NEXT_PUBLIC_` são gravadas no código durante o build. Se mudar o valor no Vercel, faça um novo deploy.

## Observação sobre a API

A API está hospedada em plano gratuito do Render, que "dorme" quando fica parada. **A primeira requisição pode levar de 30 a 60 segundos.**

## Demonstração

![Lista de eventos](docs/lista.png)
![Detalhe do evento](docs/detalhe.png)
![Meus ingressos](docs/meus-ingressos.png)
![Painel de usuários](docs/usuarios.png)

## Autor

**[Matheus Martins]** · [GitHub](https://github.com/MatheusMartinsOliveira)
