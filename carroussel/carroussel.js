function iniciarCarroussel(containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  const track = container.querySelector(".carroussel-track");
  const slides = Array.from(track.children);
  const nextButton = container.querySelector(".carroussel-btn.next");
  const prevButton = container.querySelector(".carroussel-btn.prev");

  if (!track || slides.length === 0 || !nextButton || !prevButton) return;

  let currentIndex = 0;

  function updateCarroussel() {
    const width = slides[0].getBoundingClientRect().width;
    track.style.transform = `translateX(-${currentIndex * width}px)`;
  }

  nextButton.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarroussel();
  });

  prevButton.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarroussel();
  });

  // Responsivo
  window.addEventListener("resize", updateCarroussel);

  // Inicializa a posição
  updateCarroussel();
}
