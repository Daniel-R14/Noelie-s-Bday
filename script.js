// ==============================
// FADE-IN AU SCROLL
// ==============================
const galleryItems = document.querySelectorAll(".gallery img");

function revealOnScroll() {
    galleryItems.forEach(item => {
        const top = item.getBoundingClientRect().top;
        if(top < window.innerHeight - 50){
            item.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ==============================
// MODAL PLEIN ÉCRAN POUR IMAGES
// ==============================
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");
const images = document.querySelectorAll(".gallery img");

function openModal(index) {
    modal.style.display = "flex";
    modalContent.innerHTML = `<img src="${images[index].src}" alt="Dena">`;
}

function closeModal() {
    modal.style.display = "none";
}

// ==============================
// POPUP SURPRISE
// ==============================
const surprisePopup = document.getElementById("surprisePopup");

function showSurprise(){
    surprisePopup.style.display = "flex";
    createHearts();
}

function closeSurprise(){
    surprisePopup.style.display = "none";
}

// ==============================
// EXPLOSION DE COEURS
// ==============================
function createHearts(){
    for(let i=0;i<20;i++){
        const heart = document.createElement("div");
        heart.innerHTML="💖";
        heart.style.position="fixed";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.bottom = "50px";
        heart.style.fontSize = Math.random()*20 + 20 + "px";
        heart.style.animation = "explode 1.2s ease-out forwards";
        heart.style.pointerEvents = "none";
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1200);
    }
}

// ==============================
// FERMER MODAL AU CLIQUE HORS IMAGE
// ==============================
modal.addEventListener("click", function(e){
    if(e.target === modal) closeModal();
});