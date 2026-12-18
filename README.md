# 🌐 Portfólio Web — Lucas Andrade dos Santos

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)

> Portfólio pessoal responsivo para apresentar minha trajetória, minhas habilidades e os projetos que desenvolvi no **Programa Trilhas** e na graduação em Engenharia da Computação (UEMA).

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

| Página                         | O que mostra                                                                           |
| ------------------------------ | -------------------------------------------------------------------------------------- |
| **Início** (`index.html`)      | Foto, nome, cargo, atalhos para as outras páginas, certificados e redes sociais.       |
| **Sobre mim** (`sobre.html`)   | Trajetória e objetivos, mais a lista de habilidades agrupadas por área.                |
| **Projetos** (`projetos.html`) | Cards dos projetos agrupados em _Programa Trilhas_ e _Projetos acadêmicos e pessoais_. |

---

## Funcionalidades

- **Projetos agrupados por categoria**, gerados a partir dos dados.
- **Tags de tecnologias** em cada card de projeto.
- **Dois links por projeto**: "Ver online" (versão publicada, quando existe) e "Código" (repositório no GitHub).
- **Seção de habilidades** na página "Sobre mim".
- **Layout responsivo**, de celulares (360px) a monitores grandes.
- **Acessibilidade**: HTML semântico (`main`, `header`, `nav`, `section`, `article`, `footer`), foco visível na navegação por teclado, `aria-label` nos links de ícone e texto alternativo nas imagens.
- **Fallbacks**: imagem padrão se uma capa não carregar, botão "Link em breve" para projetos sem link e mensagem amigável se não houver projetos.
- **Meta tags Open Graph**, para o link aparecer com título, descrição e imagem quando compartilhado.
- **Sem dependências**: só HTML, CSS e JavaScript puro, sem frameworks e sem etapa de build.

---

## Tecnologias

| Tecnologia            | Uso                                                                                          |
| --------------------- | -------------------------------------------------------------------------------------------- |
| **HTML5**             | Estrutura semântica das páginas e meta tags.                                                 |
| **CSS3**              | Variáveis (design tokens), Flexbox, CSS Grid, gradientes, `backdrop-filter` e media queries. |
| **JavaScript (ES6+)** | Leitura dos dados, criação dos elementos no DOM e agrupamento dos projetos.                  |
| **GitHub Pages**      | Hospedagem gratuita do site.                                                                 |

---

## Como funciona

```mermaid
flowchart LR
    A["js/dados.js<br/>(dados do portfólio)"] -->|"portfolioData"| B["js/script.js<br/>(renderização)"]
    B -->|"perfil e redes sociais"| C["index.html"]
    B -->|"texto e habilidades"| D["sobre.html"]
    B -->|"cards agrupados por categoria"| E["projetos.html"]
```

1. `js/dados.js` define o objeto global `portfolioData` com `perfil`, `habilidades`, `certificados` e `projetos`.
2. `js/script.js` espera o `DOMContentLoaded`, confere se os dados existem e preenche cada página: elementos com `data-perfil`, o texto do "Sobre mim", as tags de habilidades e os cards de projetos.
3. `css/style.css` concentra todo o estilo, compartilhado pelas três páginas.

---

## Estrutura de arquivos

```text
PortifolioLucas/
├── index.html          # Página inicial
├── sobre.html          # Sobre mim + habilidades
├── projetos.html       # Projetos agrupados por categoria
├── css/
│   └── style.css       # Estilos, variáveis e responsividade
├── js/
│   ├── dados.js        # Todo o conteúdo do site
│   └── script.js       # Monta as páginas a partir dos dados
└── assets/
    └── img/            # Foto de perfil e capas dos projetos
```

---

## Como atualizar o conteúdo

Tudo é editado em **`js/dados.js`**; não é preciso mexer no HTML nem no CSS.

### Perfil

```javascript
perfil: {
  nome: "Lucas Andrade dos Santos",
  cargo: "Desenvolvedor Front-end · Engenharia da Computação (UEMA)",
  foto: "assets/img/foto-perfil.jpg",
  sobre: `Primeiro parágrafo...

Segundo parágrafo...`,
  github: "https://github.com/lucasA51",
  linkedin: "https://www.linkedin.com/in/135lucassantos"
}
```

- Cada linha em branco no texto `sobre` vira um novo parágrafo.
- Se `github` ou `linkedin` ficar vazio, o ícone some.

### Habilidades

```javascript
habilidades: [
  {
    grupo: "Front-end",
    itens: ["HTML5 semântico", "CSS3", "JavaScript (ES6+)"],
  },
  { grupo: "Ferramentas e práticas", itens: ["Git", "GitHub", "Figma"] },
];
```

### Projetos

```javascript
projetos: [
  {
    categoria: "Programa Trilhas", // agrupa os cards
    titulo: "Formulário de Inscrição — Desafio 2",
    descricao: "Página de inscrição feita a partir de um layout no Figma...",
    imagem: "assets/img/desafio2-formulario.jpg",
    tecnologias: ["HTML5", "CSS3 (BEM)", "JavaScript"],
    demo: "https://lucasa51.github.io/Desafio2Trilhas/", // opcional
    url: "https://github.com/lucasA51/Desafio2Trilhas", // repositório
  },
];
```

- As categorias aparecem na ordem em que surgem na lista.
- Sem `demo`, o card mostra só o botão "Ver projeto". Sem `demo` e sem `url`, mostra "Link em breve".

### Certificados

```javascript
certificados: {
  urlPasta: "https://drive.google.com/drive/folders/...";
}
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

---

## Autor

**Lucas Andrade dos Santos**
Estudante de Engenharia da Computação (UEMA) e desenvolvedor front-end em formação no Programa Trilhas.

- **Portfólio:** [lucasa51.github.io/PortifolioLucas](https://lucasa51.github.io/PortifolioLucas/)
- **GitHub:** [@lucasA51](https://github.com/lucasA51)
- **LinkedIn:** [Lucas Santos](https://www.linkedin.com/in/135lucassantos)
