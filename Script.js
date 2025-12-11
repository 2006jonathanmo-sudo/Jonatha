const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const questionBox = document.getElementById("questionBox");
const loveBox = document.getElementById("loveBox");

// Botón “No” se mueve
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

// Botón “Sí” muestra animación "Te amo"
yesBtn.addEventListener("click", () => {
    questionBox.style.display = "none";
    loveBox.classList.remove("hidden");
});