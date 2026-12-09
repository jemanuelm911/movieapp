# 🎬 Movie App

Aplicação web de pesquisa e consulta de filmes, desenvolvida no âmbito de um **Frontend Challenge**. O objetivo é proporcionar uma experiência intuitiva e responsiva, permitindo aos utilizadores pesquisar filmes e consultar informações detalhadas sobre cada título.

## 🎨 Design

O design da aplicação tem como referência o protótipo disponibilizado no Figma.

[Figma – Movie App](https://www.figma.com/design/wOKx8dlosYdbcwZJq5x7rc/Movie-App?node-id=0%3A1&t=FIMLbEMhX75piEIr-1)

## 🚀 Funcionalidades

### 1. Página Inicial

- Campo de pesquisa de filmes.
- Pesquisa de filmes através de uma API externa.
- Apresentação dos resultados numa lista de filmes.
- Navegação para a página de detalhe de cada filme.
- Gestão dos diferentes estados da aplicação:
  - **Empty State:** apresentação inicial, antes de qualquer pesquisa.
  - **Loading State:** indicador visual durante o carregamento dos resultados.
  - **Not Found:** mensagem informativa quando não são encontrados resultados.

### 2. Página de Detalhe do Filme

- Apresentação detalhada das informações do filme selecionado.
- Consulta de informações através do identificador do filme.
- Gestão dos diferentes estados:
  - **Loading State:** indicador visual durante o carregamento dos dados.
  - **Not Found:** apresentação de uma mensagem quando o filme não é encontrado.

## 🛠️ Tecnologias

O projeto utiliza as seguintes tecnologias:

- **Next.js** – Framework React, com App Router.
- **React** – Construção de interfaces de utilizador.
- **TypeScript** – Tipagem estática e maior segurança no desenvolvimento.
- **CSS / CSS Modules** – Estilização e organização dos estilos.
- **OMDb API** – API externa para pesquisa e consulta de informações sobre filmes.

## 🔌 API

A aplicação utiliza a [OMDb API](https://www.omdbapi.com/) para obter os dados dos filmes.

Para utilizar a API, é necessário gerar uma chave gratuita através do seguinte endereço:

[Gerar API Key – OMDb](https://www.omdbapi.com/apikey.aspx)

A chave deverá ser configurada através de uma variável de ambiente.

## ⚙️ Instalação e configuração

### Pré-requisitos

- Node.js (versão LTS recomendada).
- npm, yarn, pnpm ou bun.
- Uma chave API da OMDb.

### 1. Clonar o repositório

```bash
git clone <repository-url>
```

### 2. Aceder à pasta do projeto

```bash
cd movie-app
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar as variáveis de ambiente

Criar um ficheiro `.env.local` na raiz do projeto:

```env
OMDB_API_URL=url_api
OMDB_API_KEY=your_api_key
```

Substituir `your_api_key` pela chave obtida na OMDb API.

**Nota:** Nunca disponibilizar ou expor chaves API privadas no código-fonte ou no repositório.

### 5. Executar a aplicação

Iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação ficará disponível em:

[http://localhost:3000](http://localhost:3000)

## 📁 Estrutura do projeto

A estrutura poderá seguir a organização abaixo:

```text
movie-app/
├── public/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── cookies/
│   │       └── page.tsx
│   │   └── terms/
│   │       └── page.tsx
│   │   └── movies/
│   │       └── [slug]/
│   │           └── page.tsx
│   ├── components/
│   ├── i18n/
│   ├── service/
│   ├── shared/
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## ✨ Melhorias e funcionalidades extra

Para além dos requisitos principais, são valorizadas as seguintes melhorias:

- **Responsive Design:** adaptação da interface a diferentes resoluções e dispositivos.
- **Temas:** suporte para Light Mode e Dark Mode.
- **Validações:** validação dos campos de pesquisa.
- **Qualidade de Código:** utilização de ESLint e Prettier.
- **TypeScript:** tipagem de componentes, funções e respostas da API.
- **React Hooks:** utilização adequada de hooks para gestão de estado e efeitos.
- **Animações:** loaders, spinners e transições suaves.
- **Internacionalização:** suporte para múltiplos idiomas.
- **Performance:** utilização de Server Components e renderização otimizada com Next.js.

## 🎯 Objetivo

Este projeto foi desenvolvido com o objetivo de demonstrar competências em:

- HTML, CSS e JavaScript.
- React e Next.js.
- Integração e consumo de REST APIs.
- Gestão de estados e tratamento de erros.
- Desenvolvimento de interfaces responsivas.
- Implementação fiel de protótipos visuais.
- Organização, manutenção e qualidade de código.

---

**Desenvolvido como parte de um Frontend Challenge.**