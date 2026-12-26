/* LÓGICA PRINCIPAL DO PORTFÓLIO (VANILLA JS) */

// Cores das bolinhas de tecnologia nos cards (inspiradas nas cores de linguagem do GitHub)
const CORES_TECNOLOGIAS = {
  HTML5: "#e34c26",
  CSS3: "#a371f7",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  React: "#61dafb",
  "Next.js": "#e6edf3",
  MapLibre: "#58a6ff",
  "deck.gl": "#f472b6",
  Figma: "#f24e1e",
  Git: "#f05032",
  Java: "#b07219",
  Spring: "#6db33f",
  Thymeleaf: "#3fb950",
  Bootstrap: "#7952b3",
  MySQL: "#58a6ff",
  C: "#a8b9cc",
  Python: "#4b8bbe",
  MQTT: "#d2a8ff",
  "Node-RED": "#e5484d",
  SciPy: "#8caae6",
  Librosa: "#c084fc",
  Google: "#34a853",
};

// Cores de destaque usadas quando o projeto não define "acento"
const ACENTOS_PADRAO = [
  "#a78bfa",
  "#22d3ee",
  "#f0b429",
  "#58a6ff",
  "#f472b6",
  "#3fb950",
];

document.addEventListener("DOMContentLoaded", () => {
  // 1. Verifica se os dados foram carregados corretamente
  if (typeof portfolioData === "undefined") {
    console.error(
      "Erro: Os dados do portfólio não foram encontrados. Certifique-se de carregar js/dados.js antes de js/script.js.",
    );
    return;
  }

  // 2. Inicializa as seções da página atual
  inicializarPerfil();
  inicializarStack();
  inicializarSobre();
  inicializarHabilidades();
  inicializarDestaques();
  inicializarProjetos();
  inicializarCertificados();
  inicializarRedesSociais();
  inicializarRodape();
});

// Preenche um conjunto de elementos marcados com data-perfil="<chave>".
function preencherTexto(chave, texto) {
  if (!texto) return;
  document
    .querySelectorAll(`[data-perfil="${chave}"]`)
    .forEach((el) => (el.textContent = texto));
}

// Preenche as informações do perfil (foto, nome, cargo, subtítulo e resumo).
function inicializarPerfil() {
  const { nome, cargo, foto, subtitulo, resumo } = portfolioData.perfil || {};

  preencherTexto("nome", nome);
  preencherTexto("cargo", cargo);
  preencherTexto("resumo", resumo);
  preencherTexto("rodape-nome", nome);

  // Nome em duas linhas no título principal: a segunda metade fica em degradê
  const tituloNome = document.querySelector('[data-perfil="nome-destaque"]');
  if (tituloNome && nome) {
    const palavras = nome.trim().split(/\s+/);
    const metade = Math.ceil(palavras.length / 2);
    const linha1 = document.createElement("span");
    linha1.textContent = palavras.slice(0, metade).join(" ");
    const linha2 = document.createElement("span");
    linha2.className = "texto-degrade";
    linha2.textContent = palavras.slice(metade).join(" ");
    // O espaço entre as linhas mantém o nome correto para leitores de tela
    tituloNome.replaceChildren(linha1, " ", linha2);
  }

  // Subtítulo "digitado": a animação usa a quantidade de caracteres do texto
  document.querySelectorAll('[data-perfil="subtitulo"]').forEach((el) => {
    if (subtitulo) el.textContent = subtitulo;
    el.style.setProperty("--caracteres", el.textContent.length);
  });

  // Foto de perfil, com imagem padrão se o arquivo não carregar
  document.querySelectorAll('[data-perfil="foto"]').forEach((img) => {
    if (!foto) return;
    img.src = foto;
    img.alt = `Foto de perfil de ${nome || "desenvolvedor"}`;
    img.onerror = () => {
      img.onerror = null;
      img.src = "assets/img/perfil.svg";
    };
  });
}

// Lista de tecnologias principais exibida na página inicial.
function inicializarStack() {
  const lista = document.getElementById("stack-lista");
  if (!lista) return;

  const stack = portfolioData.perfil && portfolioData.perfil.stack;
  if (!Array.isArray(stack) || stack.length === 0) {
    lista.remove();
    return;
  }

  lista.replaceChildren(
    ...stack.map((item) => {
      const li = document.createElement("li");
      li.className = "chip";
      li.textContent = item;
      return li;
    }),
  );
}

// Preenche os links das redes sociais (GitHub e LinkedIn) em todas as posições da página.
function inicializarRedesSociais() {
  const perfil = portfolioData.perfil || {};

  ["github", "linkedin"].forEach((rede) => {
    const url = perfil[rede];
    document.querySelectorAll(`[data-perfil="${rede}"]`).forEach((link) => {
      if (url && url.trim() !== "") {
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.hidden = true;
      }
    });
  });
}

// Configura os links de certificados (menu, página inicial e "Sobre mim").
function inicializarCertificados() {
  const links = document.querySelectorAll("[data-certificados]");
  if (links.length === 0) return;

  const urlPasta =
    portfolioData.certificados && portfolioData.certificados.urlPasta;

  links.forEach((link) => {
    if (urlPasta && urlPasta.trim() !== "") {
      link.href = urlPasta;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      // Sem link configurado, o item some para não levar a lugar nenhum
      link.closest("li") ? link.closest("li").remove() : link.remove();
    }
  });
}

// Ano atual no rodapé.
function inicializarRodape() {
  const ano = String(new Date().getFullYear());
  document.querySelectorAll("[data-ano]").forEach((el) => {
    el.textContent = ano;
  });
}

// Renderiza o texto da seção "Sobre mim" na página sobre.html.
function inicializarSobre() {
  const containerSobre = document.getElementById("sobre-texto");
  if (!containerSobre) return;

  const sobre = portfolioData.perfil && portfolioData.perfil.sobre;

  if (!sobre || sobre.trim() === "") {
    containerSobre.innerHTML =
      '<p class="texto-vazio">Nenhuma apresentação cadastrada no momento.</p>';
    return;
  }

  // Divide o texto por linhas em branco para criar parágrafos separados
  const paragrafos = sobre
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

  containerSobre.replaceChildren(
    ...paragrafos.map((texto) => {
      const p = document.createElement("p");
      p.textContent = texto;
      return p;
    }),
  );
}

// Renderiza as habilidades agrupadas por área na página sobre.html.
function inicializarHabilidades() {
  const container = document.getElementById("habilidades-lista");
  if (!container) return;

  const grupos = portfolioData.habilidades;
  if (!Array.isArray(grupos) || grupos.length === 0) {
    const cartao = container.closest(".cartao");
    if (cartao) cartao.remove();
    return;
  }

  container.innerHTML = "";
  grupos.forEach(({ grupo, itens }) => {
    if (!Array.isArray(itens) || itens.length === 0) return;

    const bloco = document.createElement("div");
    bloco.className = "habilidades-grupo";

    const titulo = document.createElement("h3");
    titulo.className = "habilidades-titulo";
    titulo.textContent = grupo;

    const lista = document.createElement("ul");
    lista.className = "chips";
    itens.forEach((texto) => {
      const item = document.createElement("li");
      item.className = "chip";
      item.textContent = texto;
      lista.appendChild(item);
    });

    bloco.appendChild(titulo);
    bloco.appendChild(lista);
    container.appendChild(bloco);
  });
}

// Descobre a cor da bolinha de uma tecnologia pelo primeiro termo do nome.
function corDaTecnologia(nome) {
  const chave = Object.keys(CORES_TECNOLOGIAS).find(
    (k) => nome === k || nome.startsWith(`${k} `),
  );
  return chave ? CORES_TECNOLOGIAS[chave] : "#8b949e";
}

// Cria um botão de link do card (abre em nova aba).
function criarBotaoCard(texto, href, primario) {
  const link = document.createElement("a");
  link.className = primario
    ? "botao botao--pequeno botao--primario"
    : "botao botao--pequeno";
  link.textContent = texto;
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

// Monta o card de um projeto.
function criarCardProjeto(proj, index, nivelTitulo) {
  const card = document.createElement("article");
  card.className = "card-projeto";
  card.style.setProperty(
    "--acento",
    proj.acento || ACENTOS_PADRAO[index % ACENTOS_PADRAO.length],
  );

  const temDemo = proj.demo && proj.demo.trim() !== "";
  const temRepo = proj.url && proj.url.trim() !== "";

  // Imagem com fallback e selo "online" para projetos publicados
  const midia = document.createElement("div");
  midia.className = "card-midia";

  const img = document.createElement("img");
  img.className = "card-imagem";
  img.src = proj.imagem || "assets/img/projeto-exemplo.svg";
  img.alt = `Imagem ilustrativa do projeto ${proj.titulo || ""}`.trim();
  img.loading = "lazy";
  img.onerror = () => {
    img.onerror = null;
    img.src = "assets/img/projeto-exemplo.svg";
  };
  midia.appendChild(img);

  if (temDemo) {
    const selo = document.createElement("span");
    selo.className = "selo-online";
    selo.textContent = "online";
    midia.appendChild(selo);
  }

  // Corpo do card
  const corpo = document.createElement("div");
  corpo.className = "card-conteudo";

  if (proj.rotulo || proj.categoria) {
    const rotulo = document.createElement("p");
    rotulo.className = "card-rotulo";
    const icone = document.createElement("span");
    icone.className = "card-icone";
    icone.setAttribute("aria-hidden", "true");
    icone.textContent = "</>";
    rotulo.appendChild(icone);
    rotulo.append(proj.rotulo || proj.categoria);
    corpo.appendChild(rotulo);
  }

  const titulo = document.createElement(nivelTitulo);
  titulo.className = "card-titulo";
  titulo.textContent = proj.titulo || `Projeto ${index + 1}`;

  const desc = document.createElement("p");
  desc.className = "card-descricao";
  desc.textContent =
    proj.descricao || "Projeto desenvolvido durante a trilha de aprendizado.";

  corpo.appendChild(titulo);
  corpo.appendChild(desc);

  if (Array.isArray(proj.tecnologias) && proj.tecnologias.length > 0) {
    const lista = document.createElement("ul");
    lista.className = "lista-tecnologias";
    lista.setAttribute("aria-label", "Tecnologias utilizadas");
    proj.tecnologias.forEach((tec) => {
      const item = document.createElement("li");
      item.className = "tecnologia";
      item.style.setProperty("--cor", corDaTecnologia(tec));
      item.textContent = tec;
      lista.appendChild(item);
    });
    corpo.appendChild(lista);
  }

  // Botões: versão publicada (se houver) e repositório
  const acoes = document.createElement("div");
  acoes.className = "card-acoes";

  if (temDemo) {
    acoes.appendChild(criarBotaoCard("Ver online", proj.demo, true));
  }

  if (temRepo) {
    acoes.appendChild(
      criarBotaoCard(temDemo ? "Código" : "Ver código", proj.url, !temDemo),
    );
  }

  if (!temDemo && !temRepo) {
    const link = document.createElement("a");
    link.className = "botao botao--pequeno desabilitado";
    link.href = "#";
    link.textContent = "Link em breve";
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", (e) => e.preventDefault());
    acoes.appendChild(link);
  }

  corpo.appendChild(acoes);
  card.appendChild(midia);
  card.appendChild(corpo);
  return card;
}

// Mostra na página inicial os projetos marcados com "destaque: true".
function inicializarDestaques() {
  const grid = document.getElementById("destaques-grid");
  if (!grid) return;

  const projetos = Array.isArray(portfolioData.projetos)
    ? portfolioData.projetos
    : [];
  const destaques = projetos.filter((p) => p.destaque);

  if (destaques.length === 0) {
    const secao = grid.closest("section");
    if (secao) secao.remove();
    return;
  }

  grid.replaceChildren(
    ...destaques.map((proj) =>
      criarCardProjeto(proj, projetos.indexOf(proj), "h3"),
    ),
  );
}

// Renderiza os cards de projetos na página projetos.html,
// agrupados pela propriedade "categoria" de cada projeto.
function inicializarProjetos() {
  const containerProjetos = document.getElementById("projetos-grid");
  if (!containerProjetos) return;

  const projetos = portfolioData.projetos;

  // Estado vazio caso não haja projetos cadastrados
  if (!projetos || !Array.isArray(projetos) || projetos.length === 0) {
    containerProjetos.innerHTML = `
      <div class="projetos-vazio">
        <p>Nenhum projeto cadastrado ainda.</p>
        <small>Adicione seus projetos no arquivo <code>js/dados.js</code>.</small>
      </div>
    `;
    return;
  }

  // Agrupa mantendo a ordem em que as categorias aparecem nos dados
  const grupos = new Map();
  projetos.forEach((proj) => {
    const categoria = proj.categoria || "Projetos";
    if (!grupos.has(categoria)) grupos.set(categoria, []);
    grupos.get(categoria).push(proj);
  });

  containerProjetos.innerHTML = "";
  let numeroGrupo = 0;

  grupos.forEach((lista, categoria) => {
    numeroGrupo++;
    const secao = document.createElement("section");
    secao.className = "grupo-projetos";

    const idTitulo = `grupo-${numeroGrupo}`;
    const titulo = document.createElement("h2");
    titulo.className = "titulo-secao";
    titulo.id = idTitulo;

    const numero = document.createElement("span");
    numero.className = "titulo-secao__numero";
    numero.textContent = `${String(numeroGrupo).padStart(2, "0")}.`;
    titulo.append(numero, ` ${categoria}`);
    secao.setAttribute("aria-labelledby", idTitulo);

    const grid = document.createElement("div");
    grid.className = "projetos-grid";
    lista.forEach((proj) => {
      grid.appendChild(criarCardProjeto(proj, projetos.indexOf(proj), "h3"));
    });

    secao.appendChild(titulo);
    secao.appendChild(grid);
    containerProjetos.appendChild(secao);
  });
}
