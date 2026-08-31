# OXi Studio

> Onde estratégia encontra design.

Site institucional do **OXi Studio**, um estúdio de design gráfico e branding baseado em São Paulo. O site permite que potenciais clientes entrem em contato diretamente com o estúdio, enviem os detalhes do projeto desejado e recebam um orçamento personalizado.

## Sobre o Estúdio

O OXi Studio oferece serviços de:

- **Identidade Visual** — logos, manuais de identidade visual e brandbooks
- **Estratégia de Marca** — posicionamento e direcionamento estratégico de marca
- **Projetos Digitais** — sites institucionais, landing pages e interfaces
- **Consultoria** — acompanhamento personalizado e análise de público

## Funcionalidades do Site

| Seção | Descrição |
|---|---|
| **Início** | Apresentação do estúdio com chamada para ação |
| **Sobre** | Descrição dos serviços oferecidos |
| **Projetos** | Portfólio com projetos destacados |
| **Feedbacks** | Depoimentos de clientes |
| **Contato** | Formulário para envio de projetos e solicitação de orçamento |

### Formulário de Contato

O formulário permite ao cliente enviar:

- Nome completo
- Email
- Telefone
- Mensagem com detalhes do projeto desejado

Dessa forma, o estúdio recebe as informações necessárias para preparar e retornar o orçamento.

## Tecnologias Utilizadas

| Tecnologia | Versão |
|---|---|
| React | 19.2.5 |
| TypeScript | ~6.0.2 |
| Vite | 8.0.10 |
| Tailwind CSS | 4.2.4 |
| Lucide React | 1.14.0 |

## Como Rodar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) (v18 ou superior)
- Gerenciador de pacotes: npm, yarn ou pnpm

### Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Entre na pasta do projeto
cd oxiStudio

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O site estará disponível em `http://localhost:5173`.

### Build para Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

## Estrutura do Projeto

```
oxiStudio/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── App.tsx          # Componente principal (toda a aplicação)
│   ├── index.css        # Configuração do Tailwind CSS
│   ├── main.tsx         # Ponto de entrada do React
│   └── assets/
│       ├── oxi studio.png
│       └── oxi_studio_2x.png
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

## Licença

© 2026 OXi Studio. Todos os direitos reservados.
