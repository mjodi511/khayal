// =========================
// ELEMENTS
// =========================

const pages          = document.querySelectorAll(".page");
const flipCard       = document.getElementById("flipCard");
const startBtn       = document.getElementById("startBtn");
const yesBtn         = document.getElementById("yesBtn");
const noBtn          = document.getElementById("noBtn");
const answerButtons  = document.querySelectorAll(".answer");
const correctAnswer  = document.getElementById("correctAnswer");
const answerResult   = document.getElementById("answerResult");
const giftBox        = document.getElementById("giftBox");
const hiddenMessage  = document.getElementById("hiddenMessage");
const nextBtn        = document.getElementById("nextBtn");
const starsContainer = document.getElementById("stars-container");
const photoRain      = document.getElementById("photoRain");
const finalEffects   = document.getElementById("finalEffects");
const globalHearts   = document.getElementById("globalHearts");
const music          = document.getElementById("bgMusic");

// =========================
// GLOBAL HEARTS (all pages)
// =========================

setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤";
    heart.style.left            = Math.random() * 100 + "%";
    heart.style.fontSize        = (12 + Math.random() * 22) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";
    heart.style.opacity         = 0.4 + Math.random() * 0.5;
    globalHearts.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
}, 350);

// =========================
// STARS
// =========================

for (let i = 0; i < 200; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.left              = Math.random() * 100 + "%";
    star.style.top               = Math.random() * 100 + "%";
    star.style.animationDuration = (3 + Math.random() * 8) + "s";
    star.style.opacity           = 0.3 + Math.random() * 0.7;
    starsContainer.appendChild(star);
}

// =========================
// PAGE SWITCH
// =========================

function showPage(pageNumber) {
    pages.forEach(page => page.classList.remove("active"));
    document.getElementById(`page${pageNumber}`).classList.add("active");
}

// =========================
// FLIP CARD
// =========================

flipCard.addEventListener("click", () => {
    flipCard.classList.toggle("flipped");
});

// =========================
// START BUTTON → Page 2 + Music
// =========================

startBtn.addEventListener("click", () => {
    music.play().catch(() => {});
    showPage(2);
});

// =========================
// RUNAWAY NO BUTTON
// =========================

function moveNoButton() {
    const btnW = noBtn.offsetWidth  || 120;
    const btnH = noBtn.offsetHeight || 50;
    const maxX = window.innerWidth  - btnW - 10;
    const maxY = window.innerHeight - btnH - 10;
    const x = 10 + Math.random() * maxX;
    const y = 10 + Math.random() * maxY;
    noBtn.style.position = "fixed";
    noBtn.style.left     = x + "px";
    noBtn.style.top      = y + "px";
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);
noBtn.addEventListener("click",      moveNoButton);

// =========================
// YES BUTTON → Page 3 (Photo Rain, 20s) → Page 4
// =========================

yesBtn.addEventListener("click", () => {
    showPage(3);
    createPhotoRain();
    setTimeout(() => showPage(4), 20000);   // 20 seconds
});

// =========================
// PHOTO RAIN (infinite)
// =========================

function createPhotoRain() {
    if (photoRain.dataset.loaded) return;
    photoRain.dataset.loaded = "true";

    for (let i = 1; i <= 17; i++) {
        const img = document.createElement("img");
        img.src = `images/photo${i}.jpg`;
        img.classList.add("falling-photo");

        const size = 110 + Math.random() * 100;
        img.style.width  = size + "px";
        img.style.height = size + "px";

        img.style.left = Math.random() * 100 + "%";

        // Speed between 8–16s so they look natural
        img.style.animationDuration = (8 + Math.random() * 8) + "s";
        // Negative delay = already mid-fall when page loads
        img.style.animationDelay    = (-Math.random() * 10) + "s";

        img.style.setProperty("--rot", (Math.random() * 20 - 10) + "deg");

        photoRain.appendChild(img);
    }
}

// =========================
// ANSWER BUTTONS (Page 4)
// Keep letting her click until she picks "More Than That"
// =========================

answerButtons.forEach(button => {
    button.addEventListener("click", () => {

        if (button === correctAnswer) {
            // Disable all buttons so she can't click again
            answerButtons.forEach(b => b.disabled = true);
            answerResult.innerText = "Correct";

            setTimeout(() => showPage(5), 2000);

        } else {
            // Wrong answer — show message but stay on page
            answerResult.innerText = "Correct... But not enough.";
            // Disable just this button so she has to try another
            button.disabled = true;
            button.style.opacity = "0.4";
        }
    });
});

// =========================
// GIFT BOX (Page 5) → show message → wait for Next button
// =========================

giftBox.addEventListener("click", () => {
    hiddenMessage.style.display = "flex";
    giftBox.style.display       = "none";
});

// Next button → Page 6
nextBtn.addEventListener("click", () => {
    showPage(6);
    startFinalEffects();
});

// =========================
// FINAL EFFECTS (Page 6)
// =========================

function startFinalEffects() {
    createConfetti();
}

// CONFETTI
function createConfetti() {
    setInterval(() => {
        const c = document.createElement("div");
        c.classList.add("confetti");
        c.style.left              = Math.random() * 100 + "%";
        c.style.background        = `hsl(${Math.random() * 360},100%,60%)`;
        c.style.animationDuration = (4 + Math.random() * 4) + "s";
        finalEffects.appendChild(c);
        setTimeout(() => c.remove(), 8000);
    }, 120);
}
