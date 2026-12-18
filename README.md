# 🌐 Portfólio Web — Lucas Andrade dos Santos

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)

> Portfólio pessoal responsivo, com tema escuro, para apresentar minha trajetória, minhas habilidades e os projetos que desenvolvi no **Programa Trilhas** e na graduação em Engenharia da Computação (UEMA).

### 🔗 Acesse: **[lucasa51.github.io/PortifolioLucas](https://lucasa51.github.io/PortifolioLucas/)**

![Página inicial do portfólio](assets/img/portfolio.jpg)

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Páginas](#páginas)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Como funciona](#como-funciona)
- [Estrutura de arquivos](#estrutura-de-arquivos)
- [Como atualizar o conteúdo](#como-atualizar-o-conteúdo)
- [Como executar localmente](#como-executar-localmente)
- [Padronização do código](#padronização-do-código)
- [Publicação](#publicação)
- [Histórico](#histórico)
- [Autor](#autor)

---

## Sobre o projeto

O portfólio nasceu no **Desafio 1** da Trilha de Desenvolvimento Front-end do Programa Trilhas e foi atualizado no **Desafio Final**, com os conhecimentos adquiridos ao longo do curso. A ideia é que ele funcione como uma ferramenta de apresentação profissional, para compartilhar em processos seletivos, entrevistas e candidaturas.

Todo o conteúdo do site (perfil, texto "Sobre mim", habilidades, certificados e projetos) fica em um único arquivo, `js/dados.js`. As páginas HTML só têm a estrutura; o JavaScript lê os dados e monta o conteúdo. Para adicionar um projeto novo, basta editar esse arquivo.

---

## Páginas

| Página                         | O que mostra                                                                                                         |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| **Início** (`index.html`)      | Apresentação com foto, nome, subtítulo digitado, janela de código, principais tecnologias e os projetos em destaque. |
| **Sobre mim** (`sobre.html`)   | Trajetória e objetivos, cartão de perfil com links e habilidades agrupadas por área.                                 |
| **Projetos** (`projetos.html`) | Cards dos projetos agrupados em _Programa Trilhas_ e _Projetos acadêmicos e pessoais_.                               |

---

## Funcionalidades

- **Tema escuro** com a mesma identidade visual do [README do meu perfil](https://github.com/lucasA51): fundo `#0d1117` com grade sutil e brilhos, degradê violeta → ciano → rosa e detalhes em fonte monoespaçada.
- **Apresentação animada**: anel em degradê girando ao redor da foto, subtítulo "digitado" com cursor piscando e uma janela de código flutuante.
- **Navegação fixa** no topo, com a página atual destacada e um link "Pular para o conteúdo" para quem navega pelo teclado.
- **Projetos em destaque** na página inicial (os marcados com `destaque: true`).
- **Cards de projeto** com cor de destaque própria, rótulo, bolinhas coloridas por tecnologia, selo "online" para os projetos publicados e botões "Ver online" e "Código".
- **Projetos agrupados por categoria** e **habilidades agrupadas por área**, gerados a partir dos dados.
- **Layout responsivo**, de celulares (360px) a monitores grandes.
- **Acessibilidade**: HTML semântico (`header`, `nav`, `main`, `section`, `article`, `footer`), foco visível, `aria-current` na navegação, `aria-label` nos links de ícone, texto alternativo nas imagens e animações desligadas para quem ativou "reduzir movimento" (`prefers-reduced-motion`).
- **Fallbacks**: imagem padrão se uma capa não carregar, botão "Link em breve" para projetos sem link e mensagem amigável se não houver projetos.
- **Meta tags Open Graph**, para o link aparecer com título, descrição e imagem quando compartilhado.
- **Sem frameworks**: só HTML, CSS e JavaScript puro, sem etapa de build. O único recurso externo são as fontes Inter e JetBrains Mono, do Google Fonts.

---

## Tecnologias

| Tecnologia            | Uso                                                                                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **HTML5**             | Estrutura semântica das páginas e meta tags.                                                                                                          |
| **CSS3**              | Variáveis (design tokens), Flexbox, CSS Grid, gradientes (`linear`, `radial` e `conic`), `color-mix()`, `backdrop-filter`, animações e media queries. |
| **JavaScript (ES6+)** | Leitura dos dados, criação dos elementos no DOM, agrupamento dos projetos e destaques.                                                                |
| **Google Fonts**      | Fontes Inter (texto) e JetBrains Mono (detalhes de código).                                                                                           |
| **Prettier**          | Padronização da formatação do código.                                                                                                                 |
| **GitHub Pages**      | Hospedagem gratuita do site.                                                                                                                          |

---

## Como funciona

```mermaid
flowchart LR
    A["js/dados.js<br/>(dados do portfólio)"] -->|"portfolioData"| B["js/script.js<br/>(renderização)"]
    B -->|"perfil, stack e destaques"| C["index.html"]
    B -->|"texto e habilidades"| D["sobre.html"]
    B -->|"cards agrupados por categoria"| E["projetos.html"]
```

1. `js/dados.js` define o objeto global `portfolioData` com `perfil`, `habilidades`, `certificados` e `projetos`.
2. `js/script.js` espera o `DOMContentLoaded`, confere se os dados existem e preenche cada página: elementos com `data-perfil`, links de redes sociais e certificados, a stack, o texto do "Sobre mim", as habilidades, os destaques e os cards de projetos.
3. `css/style.css` concentra todo o estilo, compartilhado pelas três páginas.

---

## Estrutura de arquivos

```text
PortifolioLucas/
├── index.html          # Página inicial (apresentação + destaques)
├── sobre.html          # Sobre mim + habilidades
├── projetos.html       # Projetos agrupados por categoria
├── .prettierrc.json    # Regras do Prettier
├── .editorconfig       # Indentação e codificação para qualquer editor
├── css/
│   └── style.css       # Estilos, variáveis e responsividade
├── js/
│   ├── dados.js        # Todo o conteúdo do site
│   └── script.js       # Monta as páginas a partir dos dados
└── assets/
    └── img/            # Foto de perfil, favicon e capas dos projetos
```

---

## Como atualizar o conteúdo

Tudo é editado em **`js/dados.js`**; não é preciso mexer no HTML nem no CSS.

### Perfil

```javascript
const portfolioData = {
  perfil: {
    nome: "Lucas Andrade dos Santos",
    cargo: "Desenvolvedor Front-end · Engenharia da Computação (UEMA)",
    subtitulo: "Dev Front-end · Eng. da Computação @ UEMA", // linha "digitada"
    resumo: "Frase de apresentação da página inicial...",
    stack: ["HTML", "CSS", "JavaScript", "Figma"], // chips da página inicial
    foto: "assets/img/foto-perfil.jpg",
    sobre: `Primeiro parágrafo...

Segundo parágrafo...`,
    github: "https://github.com/lucasA51",
    linkedin: "https://www.linkedin.com/in/135lucassantos",
  },
};
```

- Cada linha em branco no texto `sobre` vira um novo parágrafo.
- Se `github` ou `linkedin` ficar vazio, o ícone some.

### Habilidades

```javascript
const portfolioData = {
  habilidades: [
    {
      grupo: "Front-end",
      itens: ["HTML5 semântico", "CSS3", "JavaScript (ES6+)"],
    },
    { grupo: "Ferramentas e práticas", itens: ["Git", "GitHub", "Figma"] },
  ],
};
```

### Projetos

```javascript
const portfolioData = {
  projetos: [
    {
      categoria: "Programa Trilhas", // agrupa os cards
      titulo: "Formulário de Inscrição",
      rotulo: "Programa Trilhas · Desafio 2", // opcional
      acento: "#a78bfa", // cor de destaque do card (opcional)
      destaque: true, // aparece também na página inicial (opcional)
      descricao: "Página de inscrição feita a partir de um layout no Figma...",
      imagem: "assets/img/desafio2-formulario.jpg",
      tecnologias: ["HTML5", "CSS3 (BEM)", "JavaScript"],
      demo: "https://lucasa51.github.io/Desafio2Trilhas/", // opcional
      url: "https://github.com/lucasA51/Desafio2Trilhas", // repositório
    },
  ],
};
```

- As categorias aparecem na ordem em que surgem na lista.
- Sem `demo`, o card mostra só o botão "Ver código". Sem `demo` e sem `url`, mostra "Link em breve".
- A cor da bolinha de cada tecnologia vem da tabela `CORES_TECNOLOGIAS`, em `js/script.js`.

### Certificados

```javascript
const portfolioData = {
  certificados: {
    urlPasta: "https://drive.google.com/drive/folders/...",
  },
};
```

---

## Como executar localmente

Não há instalação nem build.

```bash
git clone https://github.com/lucasA51/PortifolioLucas.git
cd PortifolioLucas
```

Depois, use uma das opções:

- abrir o `index.html` direto no navegador;
- usar a extensão **Live Server** do VS Code;
- subir um servidor local com Python e acessar `http://localhost:8000`:

  ```bash
  python3 -m http.server 8000
  ```

---

## Padronização do código

O código é formatado com o [Prettier](https://prettier.io/). As regras ficam em `.prettierrc.json`, e o `.editorconfig` mantém indentação, quebras de linha e codificação iguais em qualquer editor.

```bash
# formata todos os arquivos
npx prettier --write .

# só verifica, sem alterar nada
npx prettier --check .
```

No VS Code, a extensão **Prettier - Code formatter** com "Format On Save" aplica as mesmas regras ao salvar.

---

## Publicação

O site está publicado com **GitHub Pages** a partir da branch `master` (pasta raiz). Como todos os caminhos são relativos, qualquer push na `master` atualiza o site em [lucasa51.github.io/PortifolioLucas](https://lucasa51.github.io/PortifolioLucas/).

Para publicar uma cópia: **Settings → Pages → Deploy from a branch → `master` / `(root)`**.

---

## Histórico

- **Desafio 1:** primeira versão, com as páginas Início, Sobre mim e Projetos.
- **Desafio Final:** inclusão do Desafio 2 e dos exercícios do Trilhas, agrupamento dos projetos por categoria, tags de tecnologias, links para as versões publicadas, seção de habilidades, meta tags e publicação no GitHub Pages.
- **Redesenho:** tema escuro com a identidade do perfil no GitHub, cabeçalho fixo, apresentação animada, projetos em destaque, novos cards e código padronizado com o Prettier.

---

## Autor

**Lucas Andrade dos Santos**
Estudante de Engenharia da Computação (UEMA) e desenvolvedor front-end em formação no Programa Trilhas.

- **Portfólio:** [lucasa51.github.io/PortifolioLucas](https://lucasa51.github.io/PortifolioLucas/)
- **GitHub:** [@lucasA51](https://github.com/lucasA51)
- **LinkedIn:** [Lucas Santos](https://www.linkedin.com/in/135lucassantos)
