document.addEventListener("DOMContentLoaded", () => {
  // Menú 
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("nav");
  menuToggle.addEventListener("click", () => {
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  });

  //  Dark mode 
  const toggleTheme = document.getElementById("toggleTheme");
  toggleTheme.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    toggleTheme.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
  });

  //  Contadores visitantes 
  let counter = 0;
  const counterSobre = document.getElementById("counter");
  const counterGaleria = document.getElementById("counterGaleria");

  window.addEventListener("load", () => {
    counter++;
    if (counterSobre) counterSobre.textContent = counter;
    if (counterGaleria) counterGaleria.textContent = counter;
  });

  // Modal
  const modal = document.getElementById("infoModal");
  const openModal = document.getElementById("openModal");
  const closeModal = document.getElementById("closeModal");

  openModal.addEventListener("click", () => { modal.style.display = "flex"; });
  closeModal.addEventListener("click", () => { modal.style.display = "none"; });
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  //  Galería 
  const img1 = document.getElementById("img1");
  const img2 = document.getElementById("img2");
  const img3 = document.getElementById("img3");
  const img4 = document.getElementById("img4");

  if (img1) img1.addEventListener("click", () => {
    img1.src = img1.src.includes("ciudad.jpg") ? "imagen1.png" : "ciudad.jpg";
  });

  if (img2) img2.addEventListener("click", () => {
    img2.src = img2.src.includes("imagen3.jpg") ? "museo.jpg" : "imagen3.jpg";
  });

  if (img3) img3.addEventListener("click", () => {
    img3.src = img3.src.includes("museo.jpg") ? "ciudad.jpg" : "museo.jpg";
  });

  if (img4) img4.addEventListener("click", () => {
    img4.src = img4.src.includes("imagen1.png") ? "imagen3.jpg" : "imagen1.png";
  });

  // Formulario
  const form = document.getElementById("contactForm");
  const formMsg = document.getElementById("formMsg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !email || !mensaje) {
      formMsg.textContent = "Por favor completa todos los campos.";
      formMsg.style.color = "red";
    } else {
      formMsg.textContent = "¡Mensaje enviado correctamente!";
      formMsg.style.color = "green";
      form.reset();
    }
  });
});


