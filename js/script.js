/* LÓGICA PRINCIPAL DO PORTFÓLIO (VANILLA JS) */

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
  inicializarSobre();
  inicializarHabilidades();
  inicializarProjetos();
  inicializarCertificados();
  inicializarRedesSociais();

  console.log("✅ Portfólio carregado com sucesso a partir de js/dados.js");
});

// Preenche informações do perfil (foto, nome, cargo e rodapé) presentes em todas as páginas.
function inicializarPerfil() {
  const { nome, cargo, foto } = portfolioData.perfil || {};

  // Nome do perfil
  const elementosNome = document.querySelectorAll('[data-perfil="nome"]');
  elementosNome.forEach((el) => {
    if (nome) el.textContent = nome;
  });

  // Cargo / descrição profissional
  const elementosCargo = document.querySelectorAll('[data-perfil="cargo"]');
  elementosCargo.forEach((el) => {
    if (cargo) el.textContent = cargo;
  });

  // Foto de perfil
  const elementosFoto = document.querySelectorAll('[data-perfil="foto"]');
  elementosFoto.forEach((img) => {
    if (foto) {
      img.src = foto;
      img.alt = `Foto de perfil de ${nome || "desenvolvedor"}`;
      // Fallback em caso de erro no carregamento da imagem
      img.onerror = () => {
        img.src = "assets/img/perfil.svg";
      };
    }
  });

  // Nome no rodapé
  const elementosRodapeNome = document.querySelectorAll(
    '[data-perfil="rodape-nome"]',
  );
  elementosRodapeNome.forEach((el) => {
    if (nome) el.textContent = nome;
  });
}

// Preenche os links das redes sociais (GitHub e LinkedIn).
function inicializarRedesSociais() {
  const { github, linkedin } = portfolioData.perfil || {};

  const linkGithub = document.querySelector('[data-perfil="github"]');
  if (linkGithub) {
    if (github && github.trim() !== "") {
      linkGithub.href = github;
      linkGithub.target = "_blank";
      linkGithub.rel = "noopener noreferrer";
      linkGithub.setAttribute("aria-label", "Acessar perfil no GitHub");
    } else {
      linkGithub.style.display = "none";
    }
  }

  const linkLinkedin = document.querySelector('[data-perfil="linkedin"]');
  if (linkLinkedin) {
    if (linkedin && linkedin.trim() !== "") {
      linkLinkedin.href = linkedin;
      linkLinkedin.target = "_blank";
      linkLinkedin.rel = "noopener noreferrer";
      linkLinkedin.setAttribute("aria-label", "Acessar perfil no LinkedIn");
    } else {
      linkLinkedin.style.display = "none";
    }
  }
}

// Configura o botão de certificados na página inicial.
function inicializarCertificados() {
  const btnCertificados = document.getElementById("btn-certificados");
  if (!btnCertificados) return;

  const urlPasta =
    portfolioData.certificados && portfolioData.certificados.urlPasta;

  if (urlPasta && urlPasta.trim() !== "") {
    btnCertificados.href = urlPasta;
    btnCertificados.target = "_blank";
    btnCertificados.rel = "noopener noreferrer";
  } else {
    // Caso o link ainda não tenha sido configurado
    btnCertificados.href = "#";
    btnCertificados.addEventListener("click", (e) => {
      e.preventDefault();
      alert(
        "O link da pasta de certificados ainda não foi configurado. Você pode defini-lo no arquivo js/dados.js.",
      );
    });
  }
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

  // Divide o texto por quebras de linha duplas para criar parágrafos separados
  const paragrafos = sobre
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

  containerSobre.innerHTML = "";
  paragrafos.forEach((texto) => {
    const p = document.createElement("p");
    p.textContent = texto;
    containerSobre.appendChild(p);
  });
}

// Renderiza as habilidades agrupadas por área na página sobre.html.
function inicializarHabilidades() {
  const container = document.getElementById("habilidades-lista");
  if (!container) return;

  const grupos = portfolioData.habilidades;
  if (!Array.isArray(grupos) || grupos.length === 0) {
    container.closest(".card-sobre")?.remove();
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

    bloco.appendChild(titulo);
    bloco.appendChild(criarListaTags(itens));
    container.appendChild(bloco);
  });
}

// Cria uma lista de "tags" (usada nas habilidades e nas tecnologias dos projetos).
function criarListaTags(itens) {
  const lista = document.createElement("ul");
  lista.className = "lista-tags";
  itens.forEach((texto) => {
    const item = document.createElement("li");
    item.className = "tag";
    item.textContent = texto;
    lista.appendChild(item);
  });
  return lista;
}

// Cria um botão de link do card (abre em nova aba).
function criarBotaoCard(texto, href, classeExtra) {
  const link = document.createElement("a");
  link.className = classeExtra ? `btn-card ${classeExtra}` : "btn-card";
  link.textContent = texto;
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

// Monta o card de um projeto.
function criarCardProjeto(proj, index) {
  const card = document.createElement("article");
  card.className = "card-projeto";

  // Imagem com fallback
  const imgWrapper = document.createElement("div");
  imgWrapper.className = "card-imagem-wrapper";

  const img = document.createElement("img");
  img.className = "card-imagem";
  img.src = proj.imagem || "assets/img/projeto-exemplo.svg";
  img.alt = `Imagem ilustrativa do projeto: ${proj.titulo || "Sem título"}`;
  img.loading = "lazy";
  img.onerror = () => {
    img.onerror = null;
    img.src = "assets/img/projeto-exemplo.svg";
  };
  imgWrapper.appendChild(img);

  // Corpo do card
  const corpo = document.createElement("div");
  corpo.className = "card-conteudo";

  const titulo = document.createElement("h4");
  titulo.className = "card-titulo";
  titulo.textContent = proj.titulo || `Projeto ${index + 1}`;

  const desc = document.createElement("p");
  desc.className = "card-descricao";
  desc.textContent =
    proj.descricao || "Projeto desenvolvido durante a trilha de aprendizado.";

  corpo.appendChild(titulo);
  corpo.appendChild(desc);

  if (Array.isArray(proj.tecnologias) && proj.tecnologias.length > 0) {
    const tags = criarListaTags(proj.tecnologias);
    tags.classList.add("card-tags");
    tags.setAttribute("aria-label", "Tecnologias utilizadas");
    corpo.appendChild(tags);
  }

  // Botões: versão publicada (se houver) e repositório
  const acoes = document.createElement("div");
  acoes.className = "card-acoes";

  const temDemo = proj.demo && proj.demo.trim() !== "";
  const temRepo = proj.url && proj.url.trim() !== "";

  if (temDemo) {
    acoes.appendChild(
      criarBotaoCard("Ver online", proj.demo, "btn-card--destaque"),
    );
  }

  if (temRepo) {
    acoes.appendChild(
      criarBotaoCard(temDemo ? "Código" : "Ver projeto", proj.url),
    );
  }

  if (!temDemo && !temRepo) {
    const link = document.createElement("a");
    link.className = "btn-card desabilitado";
    link.href = "#";
    link.textContent = "Link em breve";
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", (e) => e.preventDefault());
    acoes.appendChild(link);
  }

  corpo.appendChild(acoes);
  card.appendChild(imgWrapper);
  card.appendChild(corpo);
  return card;
}

// Renderiza dinamicamente os cards de projetos na página projetos.html,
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
  let indiceGlobal = 0;

  grupos.forEach((lista, categoria) => {
    const secao = document.createElement("section");
    secao.className = "grupo-projetos";

    const idTitulo = `grupo-${indiceGlobal}`;
    const titulo = document.createElement("h3");
    titulo.className = "grupo-projetos-titulo";
    titulo.id = idTitulo;
    titulo.textContent = categoria;
    secao.setAttribute("aria-labelledby", idTitulo);

    const grid = document.createElement("div");
    grid.className = "projetos-grid";
    lista.forEach((proj) => {
      grid.appendChild(criarCardProjeto(proj, indiceGlobal));
      indiceGlobal++;
    });

    secao.appendChild(titulo);
    secao.appendChild(grid);
    containerProjetos.appendChild(secao);
  });
}
