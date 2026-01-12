const openModalBtn = document.getElementById("openModal");
const closeModalBtn = document.getElementById("closeModal");
const overlay = document.getElementById("overlay");

// Open modal
openModalBtn.addEventListener("click", () => {
  overlay.classList.add("active");
});

// Close modal button
closeModalBtn.addEventListener("click", () => {
  overlay.classList.remove("active");
});

// Close modal on overlay click
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    overlay.classList.remove("active");
  }
});
