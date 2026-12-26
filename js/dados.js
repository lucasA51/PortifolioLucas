/* DADOS PERSONALIZÁVEIS DO PORTFÓLIO */

const portfolioData = {
  // Informações do perfil exibidas em todas as páginas
  perfil: {
    nome: "Lucas Andrade dos Santos",
    cargo: "Desenvolvedor Front-end · Engenharia da Computação (UEMA)",
    // Linha "digitada" na página inicial (curta, para caber em uma linha)
    subtitulo: "Dev Front-end · Eng. da Computação @ UEMA",
    // Frase de apresentação da página inicial
    resumo:
      "Estudante de Engenharia da Computação na UEMA que passou pela Trilha de Desenvolvimento Front-end do Programa Trilhas. Construo interfaces acessíveis e responsivas com HTML, CSS e JavaScript.",
    // Tecnologias em destaque na página inicial
    stack: ["HTML", "CSS", "JavaScript", "Figma", "Git", "Java", "Python"],
    foto: "assets/img/foto-perfil.jpg",
    sobre: `Olá! Sou o Lucas, estudante de Engenharia da Computação na Universidade Estadual do Maranhão (UEMA) e participante da Trilha de Desenvolvimento Front-end do Programa Trilhas (Inova Maranhão). Gosto de transformar ideias em interfaces que facilitem o dia a dia de quem as usa.

Durante o Trilhas, consolidei os fundamentos da web: HTML semântico, CSS moderno (Flexbox, Grid e variáveis), JavaScript para manipular o DOM e validar formulários, além de responsividade e acessibilidade. No Desafio 2, transformei um layout do Figma em uma página funcional trabalhando em dupla com Git e GitHub, usando branches, pull requests e commits padronizados.

Fora do front-end, já desenvolvi aplicações web com Java e Spring Boot, projetos de IoT com MQTT e estudos de processamento digital de sinais em Python. Essa base me ajuda a entender o caminho completo de uma aplicação, da interface ao banco de dados.

Sou movido pela curiosidade e pelo trabalho em equipe. Busco oportunidades para colaborar em projetos reais, continuar evoluindo tecnicamente e entregar interfaces acessíveis, responsivas e bem construídas.
`,
    github: "https://github.com/lucasA51",
    linkedin: "https://www.linkedin.com/in/135lucassantos",
  },

  // Competências exibidas na página "Sobre mim", agrupadas por área
  habilidades: [
    {
      grupo: "Front-end",
      itens: [
        "HTML5 semântico",
        "CSS3 (Flexbox, Grid, variáveis)",
        "JavaScript (ES6+)",
        "Manipulação do DOM",
        "Validação de formulários",
        "Design responsivo",
        "Acessibilidade (a11y)",
        "Metodologia BEM",
      ],
    },
    {
      grupo: "Ferramentas e práticas",
      itens: [
        "Git",
        "GitHub (branches e pull requests)",
        "Conventional Commits",
        "Figma",
        "VS Code",
        "GitHub Pages",
      ],
    },
    {
      grupo: "Também trabalho com",
      itens: [
        "Java",
        "Spring Boot",
        "Thymeleaf",
        "Python",
        "MySQL",
        "SQLite",
        "MQTT / IoT",
      ],
    },
  ],

  certificados: {
    urlPasta:
      "https://drive.google.com/drive/folders/13rzFfOsYxW7p9urIWp4xtcx3Rzn1q0Df?usp=drive_link",
  },

  // Projetos exibidos na página "Meus Projetos".
  // - categoria: agrupa os cards em seções (a ordem segue a primeira aparição)
  // - rotulo: texto curto acima do título do card (opcional)
  // - acento: cor de destaque do card (opcional)
  // - destaque: true para aparecer também na página inicial (opcional)
  // - demo: link da versão publicada (opcional)
  // - url: link do repositório no GitHub
  projetos: [
    {
      categoria: "Programa Trilhas",
      titulo: "Formulário de Inscrição",
      rotulo: "Programa Trilhas · Desafio 2",
      acento: "#a78bfa",
      destaque: true,
      descricao:
        "Página de inscrição do Programa Trilhas feita em dupla a partir de um layout no Figma. Valida nome, data de nascimento, CPF (com dígitos verificadores), e-mail e telefone, aplica máscaras de digitação e se adapta a celulares e tablets.",
      imagem: "assets/img/desafio2-formulario.jpg",
      tecnologias: [
        "HTML5",
        "CSS3 (BEM)",
        "JavaScript",
        "Figma",
        "Git e GitHub",
      ],
      demo: "https://lucasa51.github.io/Desafio2Trilhas/",
      url: "https://github.com/lucasA51/Desafio2Trilhas",
    },
    {
      categoria: "Programa Trilhas",
      titulo: "Portfólio Pessoal",
      rotulo: "Programa Trilhas · Desafio 1 e Final",
      acento: "#22d3ee",
      destaque: true,
      descricao:
        "Este site. Portfólio estático e responsivo, com tema escuro, em que todo o conteúdo (perfil, habilidades e projetos) fica em um único arquivo de dados e as páginas são montadas dinamicamente com JavaScript puro.",
      imagem: "assets/img/portfolio.jpg",
      tecnologias: ["HTML5", "CSS3", "JavaScript"],
      demo: "https://lucasa51.github.io/PortifolioLucas/",
      url: "https://github.com/lucasA51/PortifolioLucas",
    },
    {
      categoria: "Programa Trilhas",
      titulo: "Lógica de Programação em JavaScript",
      rotulo: "Programa Trilhas · Exercícios",
      acento: "#f1e05a",
      descricao:
        "Exercícios de lógica resolvidos no Trilhas: variáveis, operadores, condicionais, laços de repetição, funções e refatoração de código com boas práticas.",
      imagem: "assets/img/logica-js.svg",
      tecnologias: ["JavaScript"],
      url: "https://github.com/lucasA51/desafio1-trilhas2B",
    },
    {
      categoria: "Programa Trilhas",
      titulo: "Lógica e Análise de Dados",
      rotulo: "Trilha de Ciência de Dados",
      acento: "#34d399",
      descricao:
        "Desafio da Trilha de Ciência de Dados: questões de lógica de programação em JavaScript e uma análise de dados no Google Sheets acompanhada de relatório.",
      imagem: "assets/img/analise-dados.svg",
      tecnologias: ["JavaScript", "Google Sheets"],
      url: "https://github.com/lucasA51/desafio2",
    },
    {
      categoria: "Projetos acadêmicos e pessoais",
      titulo: "Arbor Dashboard",
      rotulo: "Dados Geoespaciais",
      acento: "#a3e635",
      descricao:
        "Mapa interativo da arborização e do calor urbano em São Luís, Teresina, Rio de Janeiro e Cuiabá. Um pipeline em Python reúne dados do Censo 2022, de satélites e do OpenStreetMap em hexágonos, e o site calcula no navegador a relação entre copa das árvores e temperatura do solo.",
      imagem: "assets/img/arbor.jpg",
      tecnologias: [
        "TypeScript",
        "React",
        "Next.js",
        "MapLibre",
        "deck.gl",
        "Python",
      ],
      url: "https://github.com/lucasA51/TreeWebApp",
    },
    {
      categoria: "Projetos acadêmicos e pessoais",
      titulo: "O Arauto do Rei",
      rotulo: "Engenharia de Software",
      acento: "#f0b429",
      descricao:
        "Portal de notícias temático inspirado no universo de Game of Thrones, com área administrativa, autenticação e cadastro, edição e exclusão de notícias.",
      imagem: "assets/img/projeto-3.png",
      tecnologias: ["Java", "Spring Boot", "Thymeleaf", "Bootstrap"],
      url: "https://github.com/lucasA51/o-arauto-do-rei",
    },
    {
      categoria: "Projetos acadêmicos e pessoais",
      titulo: "Plataforma de Eventos",
      rotulo: "Acadêmico · UEMA",
      acento: "#58a6ff",
      descricao:
        "Aplicação web para divulgação e gestão de eventos acadêmicos da UEMA, com interface em Thymeleaf e API REST consumida via fetch.",
      imagem: "assets/img/projeto-4.png",
      tecnologias: ["Java", "Spring Boot", "MySQL", "JavaScript"],
      url: "https://github.com/lucasA51/PlataformaDeEventos",
    },
    {
      categoria: "Projetos acadêmicos e pessoais",
      titulo: "Sensor MQTT",
      rotulo: "IoT",
      acento: "#f472b6",
      descricao:
        "Simulação de um sensor de distância (ESP32 + HC-SR04) que envia leituras via MQTT para um dashboard no Node-RED e para um banco SQLite.",
      imagem: "assets/img/projeto-2.png",
      tecnologias: ["C", "Python", "MQTT", "Node-RED"],
      url: "https://github.com/lucasA51/sensor-mqtt",
    },
    {
      categoria: "Projetos acadêmicos e pessoais",
      titulo: "Filtro Digital",
      rotulo: "Processamento de Sinais",
      acento: "#3fb950",
      descricao:
        "Filtros passa-baixas e passa-altas em Python, com gráficos que demonstram propriedades do sinal e do filtro no tempo e na frequência.",
      imagem: "assets/img/projeto-1.jpg",
      tecnologias: ["Python", "SciPy", "Librosa"],
      url: "https://github.com/lucasA51/ProjetoFiltroDigital",
    },
  ],
};
