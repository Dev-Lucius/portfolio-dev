# Portfolio Dev

Portfólio pessoal de **Lucas Oliveira**, desenvolvido com **React** e **Vite**, criado para apresentar minha trajetória, habilidades técnicas, formação acadêmica e projetos em desenvolvimento de software.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222222?logo=github)](https://dev-lucius.github.io/portfolio-dev/)

🔗 **Acesse o projeto ao vivo:** [dev-lucius.github.io/portfolio-dev](https://dev-lucius.github.io/portfolio-dev/)

---

## Preview

> 📌 *Espaço reservado para captura de tela ou GIF do portfólio em execução.*
> Para adicionar um preview, salve a imagem no repositório (ex.: `docs/preview.png`) e referencie com `![Preview do Portfólio](./docs/preview.png)`.

---

## Seções Implementadas

| Seção | Componente | Descrição |
| :--- | :--- | :--- |
| **Navegação** | `NavBar.jsx` | Barra fixa responsiva com links de rolagem suave e redes sociais. |
| **Home** | `Banner.jsx` | Apresentação inicial com texto rotativo animado e chamada para contato. |
| **Sobre mim** | `About.jsx` | Resumo profissional e pilares técnicos (Back-End, Front-End, Bancos de Dados e Arquitetura). |
| **Skills** | `Skills.jsx` | Carrossel interativo e responsivo com **Swiper** apresentando tecnologias e fundamentos. |
| **Projetos** | `Projects.jsx` / `ProjectCard.jsx` | Galeria com filtro por categoria (*Todos*, *Front-End*, *Back-End*), área reservada para prints e link direto ao GitHub abaixo de cada card. |
| **Formação** | `Education.jsx` | Formação acadêmica em Análise e Desenvolvimento de Sistemas e cursos complementares. |
| **Contato** | `Contact.jsx` | Formulário interativo com validação de campos e feedback visual. |
| **Rodapé** | `Footer.jsx` | Caixa de newsletter, links sociais (`SocialLinks.jsx`) e direitos autorais. |

---

## Tecnologias Utilizadas

* **Core & Build:** React 19, Vite 8, JavaScript (ES Modules), HTML5, CSS3
* **UI, Layout & Animações:** Bootstrap 5, React-Bootstrap, React Bootstrap Icons, Animate.css, Swiper, `IntersectionObserver` (`TrackVisibility.jsx`)
* **Testes:** Vitest, Testing Library (`@testing-library/react`, `@testing-library/jest-dom`), `jsdom`
* **CI/CD & Hospedagem:** GitHub Actions + GitHub Pages

---

## Estrutura do Projeto

```text
portfolio-dev/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── favicon.ico
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── font/
│   │   └── img/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Banner.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── NavBar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── SocialLinks.jsx
│   │   └── TrackVisibility.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── App.test.jsx
│   ├── index.css
│   ├── main.jsx
│   └── setupTests.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## Como Executar Localmente

### Pré-requisitos
* **Node.js** (`^20.19.0` ou `>=22.12.0`) e **npm** instalados.

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/Dev-Lucius/portfolio-dev.git

# 2. Acesse o diretório do projeto
cd portfolio-dev

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação ficará disponível em `http://localhost:5173/portfolio-dev/`.

### Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento com Vite (HMR). |
| `npm test` | Executa a suíte de testes unitários com Vitest. |
| `npm run test:watch` | Executa os testes em modo observação. |
| `npm run build` | Gera o bundle otimizado para produção na pasta `dist/`. |
| `npm run preview` | Serve localmente os arquivos gerados em `dist/`. |

---

## Deploy Automático (CI/CD)

O deploy para o **GitHub Pages** é automatizado pelo workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml). A cada `push` na branch `main` (ou disparo manual via *Actions*), o pipeline:

1. Instala as dependências com `npm ci`;
2. Executa os testes com `npm test`;
3. Gera o build de produção com `npm run build` (usando `base: '/portfolio-dev/'` no `vite.config.js`);
4. Publica a pasta `dist/` no ambiente `github-pages`.

---

## Próximas Melhorias

* [ ] Adicionar capturas de tela reais nos cards da seção de **Projetos** (`imgUrl` em `Projects.jsx`).
* [ ] Integrar o formulário de **Contato** com um serviço de envio de e-mails (ex.: EmailJS ou Formspree).
* [ ] Atualizar os links de LinkedIn e outras redes sociais em `SocialLinks.jsx`.
* [ ] Incluir uma captura de tela principal na seção **Preview** deste `README.md`.

---

## Autor

**Lucas Oliveira** — Estudante de **Análise e Desenvolvimento de Sistemas**, com foco em **Back-End, Front-End, bancos de dados e arquitetura de software**.

* **Portfólio ao Vivo:** [dev-lucius.github.io/portfolio-dev](https://dev-lucius.github.io/portfolio-dev/)
* **GitHub:** [github.com/Dev-Lucius](https://github.com/Dev-Lucius)
* **Repositório:** [Dev-Lucius/portfolio-dev](https://github.com/Dev-Lucius/portfolio-dev)
