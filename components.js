async function carregarComponente(id, caminho, callback) {
  const elemento = document.getElementById(id);
  try {
    const resposta = await fetch(caminho);
    const html = await resposta.text();
    elemento.innerHTML = html;

    // Executa callback se fornecido
    if (callback && typeof callback === "function") {
      callback();
    }
  } catch (erro) {
    elemento.innerHTML = "<p>Erro ao carregar componente.</p>";
    console.error("Erro:", erro);
  }
}

// Função para carregar os componentes internos da main
async function inicializarComponentesMain() {
  carregarComponente("cards-container", "components/cards/cards.html");
  carregarComponente("acordeao-container", "components/acordeao/acordeao.html");
  carregarComponente(
    "carrossel-container",
    "components/carrossel/carrossel.html"
  );
}

document.addEventListener("DOMContentLoaded", async () => {
  await carregarComponente("header-container", "header/header.html");
  await carregarComponente("main-container", "main/main.html");
  await carregarComponente("footer-container", "footer/footer.html");

  // Depois que a main foi carregada, inicializa os componentes internos
  inicializarComponentesMain();
});
