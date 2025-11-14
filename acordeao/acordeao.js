function iniciarAcordeao(containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  const titulos = container.querySelectorAll(".acordeao-titulo");
  titulos.forEach((titulo) => {
    titulo.addEventListener("click", () => {
      const item = titulo.parentElement;
      const wrapper = item.parentElement;

      wrapper.querySelectorAll(".acordeao-item").forEach((i) => {
        if (i !== item) i.classList.remove("active");
      });

      item.classList.toggle("active");
    });
  });
}
