// ── Image URLs ──────────────────────────────────────────────
const IMAGES = {
    1: "https://plus.unsplash.com/premium_photo-1678037611062-630433d271b1?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBhcGVyJTIwYW5pbWF0ZWR8ZW58MHx8MHx8fDA%3D",
    2: "https://images.unsplash.com/photo-1679574094666-d3fdcc548532?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cm9jayUyMGFuaW1hdGVkJTIwb24lMjBvcmFuZ2UlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww",
    3: "https://images.unsplash.com/photo-1668853060178-2d53667b7345?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2Npc3NvcnMlMjBhbmltYXRlZHxlbnwwfHwwfHx8MA%3D%3D"
};

const NAMES = { 1: "Paper", 2: "Rock", 3: "Scissors" };

// ── State ────────────────────────────────────────────────────
let userturn = null;   // 1=Paper, 2=Rock, 3=Scissors
let random = null;     // computer's choice (set on Play)
let scores = { user: 0, draw: 0, comp: 0 };

// ── DOM refs ─────────────────────────────────────────────────
const userImg         = document.getElementById("paperimg");
const compImg         = document.getElementById("compimg");
const userInner       = document.getElementById("userInner");
const compInner       = document.getElementById("compInner");
const userChoiceLabel = document.getElementById("userChoiceLabel");
const compChoiceLabel = document.getElementById("compChoiceLabel");
const userRing        = document.getElementById("userRing");
const compRing        = document.getElementById("compRing");
const resultBanner    = document.getElementById("resultBanner");
const userScoreEl     = document.getElementById("userScore");
const drawScoreEl     = document.getElementById("drawScore");
const compScoreEl     = document.getElementById("compScore");
const choiceBtns      = document.querySelectorAll(".choice-btn");

// ── Helpers ───────────────────────────────────────────────────
function setAvatar(imgEl, inner, value) {
    if (!value) return;
    imgEl.style.display = "block";
    imgEl.src = IMAGES[value];
    inner.classList.remove("empty");
}

function triggerRingAnim(ring) {
    ring.classList.remove("animating");
    void ring.offsetWidth; // reflow
    ring.classList.add("animating");
    setTimeout(() => ring.classList.remove("animating"), 500);
}

function showBanner(msg, type) {
    resultBanner.textContent = msg;
    resultBanner.className = `result-banner ${type}`;
    resultBanner.style.display = "block";
}

function hideBanner() {
    resultBanner.style.display = "none";
}

function updateScores() {
    userScoreEl.textContent = scores.user;
    drawScoreEl.textContent = scores.draw;
    compScoreEl.textContent = scores.comp;
}

// ── Choice buttons ────────────────────────────────────────────
choiceBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        hideBanner();
        userturn = parseInt(btn.dataset.choice);

        // Highlight selected
        choiceBtns.forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");

        // Update user avatar
        setAvatar(userImg, userInner, userturn);
        userChoiceLabel.textContent = NAMES[userturn];
        triggerRingAnim(userRing);
    });
});

// ── Play button ───────────────────────────────────────────────
document.getElementById("play").addEventListener("click", () => {
    if (!userturn) {
        showBanner("⚡ Pick a move first!", "draw");
        return;
    }
    hideBanner();

    // Computer picks 1–3
    random = Math.floor(Math.random() * 3) + 1;

    setAvatar(compImg, compInner, random);
    compChoiceLabel.textContent = NAMES[random];
    triggerRingAnim(compRing);
});

// ── Result button ─────────────────────────────────────────────
document.getElementById("result").addEventListener("click", () => {
    if (!userturn) {
        showBanner("⚡ Pick a move first!", "draw");
        return;
    }
    if (!random) {
        showBanner("⚡ Hit Play to reveal the computer's move!", "draw");
        return;
    }

    let outcome;
    if (random === userturn) {
        outcome = "draw";
        scores.draw++;
        showBanner("🤝 It's a Draw!", "draw");
    } else if (
        (userturn === 1 && random === 2) ||   // Paper beats Rock
        (userturn === 2 && random === 3) ||   // Rock beats Scissors
        (userturn === 3 && random === 1)       // Scissors beats Paper
    ) {
        outcome = "win";
        scores.user++;
        showBanner("🏆 You Win!", "win");
    } else {
        outcome = "lose";
        scores.comp++;
        showBanner("💀 Computer Wins!", "lose");
    }

    updateScores();

    // Lock choice buttons until reset
    choiceBtns.forEach(b => b.disabled = true);
});

// ── Reset button ──────────────────────────────────────────────
document.getElementById("resetBtn").addEventListener("click", () => {
    userturn = null;
    random = null;

    // Reset avatars
    userImg.src = "";
    userImg.style.display = "none";
    compImg.src = "";
    compImg.style.display = "none";
    userInner.classList.add("empty");
    compInner.classList.add("empty");
    userChoiceLabel.textContent = "—";
    compChoiceLabel.textContent = "—";

    // Reset choice buttons
    choiceBtns.forEach(b => {
        b.classList.remove("selected");
        b.disabled = false;
    });

    hideBanner();
});
