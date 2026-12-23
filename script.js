
/* ==========================================
   SOULFULPAGES - BIRTHDAY SURPRISE
   Burgundy & Sage Green
   Interactive Romantic Experience
   ========================================== */

const CONFIG = {
    birthdayName: "My Favourite Person",
    birthdayDate: "",
    musicVolume: 0.35,

    colors: [
        "#641e36",
        "#a3b18a",
        "#c5a572",
        "#faf6ed",
        "#34483c",
        "#873d53"
    ]
};

let currentPage = 1;
let totalPages = 10;
let envelopeOpened = false;
let giftOpened = false;
let typingTimer;
let envelopeTimer;

const $ = (selector) =>
    document.querySelector(selector);

const $$ = (selector) =>
    document.querySelectorAll(selector);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

/* ==========================================
   INITIALIZE WEBSITE
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    totalPages = $$(".page").length || 10;

    personalizeWebsite();
    createFloatingHearts();
    createBotanicalLeaves();
    createSparkles();
    createBalloons();
    initializeMusic();
    initializeNavigation();
    initializeCountdown();

    goToPage(1);

    setInterval(updateCountdown, 1000);
});

/* ==========================================
   PERSONALIZATION
   ========================================== */

function personalizeWebsite() {

    const name = $("#birthday-name");

    if (name) {
        name.textContent = CONFIG.birthdayName;
    }
}

/* ==========================================
   SMOOTH PAGE NAVIGATION
   ========================================== */

function goToPage(pageNumber) {

    pageNumber = Number(pageNumber);

    if (
        !Number.isInteger(pageNumber) ||
        pageNumber < 1 ||
        pageNumber > totalPages
    ) return;

    const target = $(`#page-${pageNumber}`);

    if (!target) return;

    clearInterval(typingTimer);
    clearTimeout(envelopeTimer);

    $$(".page").forEach(page => {

        page.classList.remove("active");
        page.hidden = true;
        page.style.display = "none";

    });

    target.hidden = false;
    target.style.display = "flex";

    void target.offsetWidth;

    target.classList.add("active");

    currentPage = pageNumber;

    updateNavigation();

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    if (pageNumber === 2 || pageNumber === 9) {

        startTypingEffect(target);

    }

    if (pageNumber === 4) {

        launchConfetti(160);

    }

    if (pageNumber === 10) {

        launchConfetti(200);

    }
}

function nextPage() {

    if (currentPage < totalPages) {
        goToPage(currentPage + 1);
    }
}

function previousPage() {

    if (currentPage > 1) {
        goToPage(currentPage - 1);
    }
}

function initializeNavigation() {

    const previous = $("#previous-page");
    const next = $("#next-page");

    if (previous) {
        previous.onclick = previousPage;
    }

    if (next) {
        next.onclick = nextPage;
    }

    document.addEventListener("keydown", event => {

        if (
            event.target.matches(
                "input, textarea, select, button"
            )
        ) return;

        if (event.key === "ArrowRight") {
            nextPage();
        }

        if (event.key === "ArrowLeft") {
            previousPage();
        }

    });
}

function updateNavigation() {

    const progress = $("#progress-bar");
    const counter = $("#page-counter");
    const previous = $("#previous-page");
    const next = $("#next-page");

    if (progress) {

        progress.style.width =
            `${currentPage / totalPages * 100}%`;

    }

    if (counter) {

        counter.textContent =
            `${currentPage} / ${totalPages}`;

    }

    if (previous) {
        previous.disabled = currentPage === 1;
    }

    if (next) {
        next.disabled = currentPage === totalPages;
    }
}

/* ==========================================
   PAGE 1 - ANIMATED ENVELOPE
   ========================================== */

function openEnvelope() {

    if (envelopeOpened) {

        goToPage(2);
        return;

    }

    const envelope =
        $("#envelope") ||
        $(".envelope-container");

    if (!envelope) {

        goToPage(2);
        return;

    }

    envelopeOpened = true;

    envelope.classList.add("open");

    const hint = $(".tap-hint");

    if (hint) {

        hint.textContent =
            "A little piece of my heart, just for you...";

    }

    createHeartBurst(envelope, 22);

    envelopeTimer = setTimeout(() => {

        if (currentPage === 1) {
            goToPage(2);
        }

    }, reducedMotion ? 100 : 2200);
}

/* ==========================================
   FLOATING BURGUNDY HEARTS
   ========================================== */

function createFloatingHearts() {

    const container = $("#floating-hearts");

    if (!container || reducedMotion) return;

    const hearts = ["♥", "♡", "♥", "♡"];

    for (let i = 0; i < 24; i++) {

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        heart.textContent =
            hearts[i % hearts.length];

        heart.style.left =
            `${Math.random() * 100}%`;

        heart.style.fontSize =
            `${12 + Math.random() * 23}px`;

        heart.style.animationDuration =
            `${10 + Math.random() * 12}s`;

        heart.style.animationDelay =
            `${-Math.random() * 20}s`;

        container.appendChild(heart);
    }
}

/* ==========================================
   FLOATING SAGE GREEN BOTANICAL LEAVES
   ========================================== */

function createBotanicalLeaves() {

    const container = $("#floating-hearts");

    if (!container || reducedMotion) return;

    for (let i = 0; i < 16; i++) {

        const leaf = document.createElement("span");

        leaf.className = "floating-leaf";

        leaf.style.left =
            `${Math.random() * 100}%`;

        leaf.style.width =
            `${12 + Math.random() * 13}px`;

        leaf.style.height =
            `${22 + Math.random() * 20}px`;

        leaf.style.animationDuration =
            `${14 + Math.random() * 12}s`;

        leaf.style.animationDelay =
            `${-Math.random() * 25}s`;

        container.appendChild(leaf);
    }
}

/* ==========================================
   MAGICAL GOLDEN SPARKLES
   ========================================== */

function createSparkles() {

    const container = $("#sparkles");

    if (!container || reducedMotion) return;

    const symbols = ["✦", "✧", "·", "✦"];

    for (let i = 0; i < 35; i++) {

        const sparkle =
            document.createElement("span");

        sparkle.className = "sparkle";

        sparkle.textContent =
            symbols[i % symbols.length];

        sparkle.style.left =
            `${Math.random() * 100}%`;

        sparkle.style.top =
            `${Math.random() * 100}%`;

        sparkle.style.fontSize =
            `${7 + Math.random() * 14}px`;

        sparkle.style.animationDelay =
            `${-Math.random() * 5}s`;

        container.appendChild(sparkle);
    }
}

/* ==========================================
   ROMANTIC HEART BURST ANIMATION
   ========================================== */

function createHeartBurst(element, amount = 18) {

    if (!element || reducedMotion) return;

    const rect = element.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("span");

        heart.textContent = i % 2 ? "♥" : "✦";

        const color =
            CONFIG.colors[i % CONFIG.colors.length];

        Object.assign(heart.style, {

            position: "fixed",
            left: `${centerX}px`,
            top: `${centerY}px`,
            color: color,
            fontSize: `${14 + Math.random() * 18}px`,
            pointerEvents: "none",
            zIndex: "999"

        });

        document.body.appendChild(heart);

        const angle = Math.random() * Math.PI * 2;
        const distance = 70 + Math.random() * 170;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        const animation = heart.animate([

            {
                transform: "translate(0,0) scale(0.5)",
                opacity: 1
            },

            {
                transform:
                    `translate(${x}px,${y}px) rotate(180deg) scale(1.2)`,
                opacity: 0
            }

        ], {

            duration: 1000 + Math.random() * 700,
            easing: "ease-out",
            fill: "forwards"

        });

        animation.onfinish = () => heart.remove();
    }
}

/* ==========================================
   PAGE 2 & 9 - EMOTIONAL TYPING EFFECT
   ========================================== */

function startTypingEffect(page) {

    const element =
        page.querySelector("#typing-message") ||
        page.querySelector(".typing-text") ||
        page.querySelector(".letter-card p");

    if (!element || reducedMotion) return;

    if (!element.dataset.originalText) {

        element.dataset.originalText =
            element.textContent.trim();

    }

    const message = element.dataset.originalText;

    if (!message) return;

    const characters = Array.from(message);

    element.textContent = "";
    element.classList.add("typing");

    let index = 0;

    clearInterval(typingTimer);

    typingTimer = setInterval(() => {

        element.textContent += characters[index];

        index++;

        if (index >= characters.length) {

            clearInterval(typingTimer);
            element.classList.remove("typing");

        }

    }, 28);
}

/* ==========================================
   PAGE 3 - LIVE BIRTHDAY COUNTDOWN
   ========================================== */

function initializeCountdown() {

    updateCountdown();

}

function updateCountdown() {

    const targetDate =
        new Date(CONFIG.birthdayDate).getTime();

    if (!CONFIG.birthdayDate || isNaN(targetDate)) {

        ["days", "hours", "minutes", "seconds"]
            .forEach(id => {

                const element =
                    document.getElementById(id);

                if (element) {
                    element.textContent = "--";
                }

            });

        return;
    }

    const difference =
        Math.max(0, targetDate - Date.now());

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        difference / (1000 * 60 * 60) % 24
    );

    const minutes = Math.floor(
        difference / (1000 * 60) % 60
    );

    const seconds = Math.floor(
        difference / 1000 % 60
    );

    const values = {

        days: days,
        hours: hours,
        minutes: minutes,
        seconds: seconds

    };

    Object.entries(values).forEach(([id, value]) => {

        const element = document.getElementById(id);

        if (element) {

            element.textContent =
                String(value).padStart(2, "0");

        }

    });
}

/* ==========================================
   PAGE 4 - FLOATING BIRTHDAY BALLOONS
   ========================================== */

function createBalloons() {

    const container = $("#balloons");

    if (!container || reducedMotion) return;

    for (let i = 0; i < 12; i++) {

        const balloon = document.createElement("div");

        balloon.className = "balloon";

        balloon.style.left =
            `${Math.random() * 95}%`;

        balloon.style.animationDuration =
            `${10 + Math.random() * 9}s`;

        balloon.style.animationDelay =
            `${-Math.random() * 18}s`;

        balloon.style.width =
            `${40 + Math.random() * 30}px`;

        balloon.style.height =
            `${60 + Math.random() * 35}px`;

        container.appendChild(balloon);
    }
}

/* ==========================================
   PAGE 6 - SECRET ROMANTIC MESSAGES
   ========================================== */

function revealReason(card) {

    if (!card) return;

    const front =
        card.querySelector(".reason-front");

    const message =
        card.querySelector(".reason-message");

    if (card.classList.contains("revealed")) {

        card.classList.remove("revealed");

        if (front) front.hidden = false;
        if (message) message.hidden = true;

        card.setAttribute("aria-expanded", "false");

        return;
    }

    card.classList.add("revealed");

    if (front) front.hidden = true;
    if (message) message.hidden = false;

    card.setAttribute("aria-expanded", "true");

    createHeartBurst(card, 10);
}

/* ==========================================
   PAGE 7 - INTERACTIVE BIRTHDAY CAKE
   ========================================== */

function blowCandle(candle) {

    if (
        !candle ||
        candle.classList.contains("blown")
    ) return;

    candle.classList.add("blown");

    candle.setAttribute("aria-pressed", "true");

    createCandleSmoke(candle);

    const candles = Array.from($$(".candle"));

    const allBlown = candles.every(item =>

        item.classList.contains("blown")

    );

    if (allBlown) {

        launchConfetti(220);

        const message =
            $("#cake-message") ||
            $("#wish-message") ||
            $("#candle-message");

        if (message) {

            message.hidden = false;

            message.textContent =
                "May every beautiful wish in your heart come true. Happy Birthday!";

        } else {

            const cake = $(".cake-container");

            if (cake && !$("#generated-wish")) {

                const wish = document.createElement("p");

                wish.id = "generated-wish";
                wish.className = "romantic-quote";

                wish.textContent =
                    "Your wish is on its way to the stars. Happy Birthday!";

                cake.insertAdjacentElement(
                    "afterend",
                    wish
                );
            }
        }
    }
}

function createCandleSmoke(candle) {

    if (reducedMotion) return;

    const rect = candle.getBoundingClientRect();

    for (let i = 0; i < 5; i++) {

        const smoke = document.createElement("span");

        Object.assign(smoke.style, {

            position: "fixed",
            left: `${rect.left + rect.width / 2}px`,
            top: `${rect.top - 8}px`,
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            background: "#a3b18a",
            filter: "blur(4px)",
            pointerEvents: "none",
            zIndex: "500"

        });

        document.body.appendChild(smoke);

        const animation = smoke.animate([

            {
                transform: "translateY(0) scale(0.5)",
                opacity: 0.6
            },

            {
                transform:
                    `translate(${i * 8 - 15}px,-75px) scale(2.5)`,
                opacity: 0
            }

        ], {

            duration: 1500,
            delay: i * 100,
            fill: "forwards"

        });

        animation.onfinish = () => smoke.remove();
    }
}

function blowAllCandles() {

    $$(".candle").forEach((candle, index) => {

        setTimeout(() => {

            blowCandle(candle);

        }, index * 200);

    });
}

/* ==========================================
   PAGE 8 - SURPRISE GIFT OPENING
   ========================================== */

function openGift() {

    if (giftOpened) return;

    const gift =
        $("#gift-box") ||
        $(".gift-box");

    const message = $("#gift-message");

    if (!gift) return;

    giftOpened = true;

    gift.classList.add("open");

    createHeartBurst(gift, 30);

    launchConfetti(120);

    setTimeout(() => {

        if (!giftOpened) return;

        if (message) {

            message.hidden = false;
            message.style.display = "block";

        }

    }, reducedMotion ? 0 : 800);
}

/* ==========================================
   LUXURY CONFETTI CELEBRATION
   ========================================== */

let confettiParticles = [];
let confettiRunning = false;

function launchConfetti(amount = 150) {

    if (reducedMotion) return;

    const canvas = $("#confetti-canvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (let i = 0; i < amount; i++) {

        confettiParticles.push({

            x: canvas.width * (0.25 + Math.random() * 0.5),
            y: canvas.height * 0.5,

            vx: (Math.random() - 0.5) * 16,
            vy: -5 - Math.random() * 13,

            gravity: 0.13 + Math.random() * 0.1,

            size: 4 + Math.random() * 7,

            rotation: Math.random() * Math.PI * 2,

            spin: (Math.random() - 0.5) * 0.2,

            color:
                CONFIG.colors[
                    Math.floor(
                        Math.random() * CONFIG.colors.length
                    )
                ],

            opacity: 1,
            life: 180 + Math.random() * 80

        });
    }

    if (confettiRunning) return;

    confettiRunning = true;

    function animateConfetti() {

        ctx.clearRect(
            0, 0, canvas.width, canvas.height
        );

        confettiParticles.forEach(particle => {

            particle.x += particle.vx;
            particle.y += particle.vy;

            particle.vy += particle.gravity;

            particle.vx *= 0.995;

            particle.rotation += particle.spin;

            particle.life--;

            if (particle.life < 50) {

                particle.opacity =
                    Math.max(0, particle.life / 50);

            }

            ctx.save();

            ctx.globalAlpha = particle.opacity;

            ctx.translate(
                particle.x,
                particle.y
            );

            ctx.rotate(particle.rotation);

            ctx.fillStyle = particle.color;

            ctx.fillRect(
                -particle.size / 2,
                -particle.size / 2,
                particle.size,
                particle.size * 0.6
            );

            ctx.restore();
        });

        confettiParticles =
            confettiParticles.filter(particle =>

                particle.life > 0 &&
                particle.y < canvas.height + 50

            );

        if (confettiParticles.length > 0) {

            requestAnimationFrame(animateConfetti);

        } else {

            confettiRunning = false;

            ctx.clearRect(
                0, 0, canvas.width, canvas.height
            );

        }
    }

    animateConfetti();
}

/* ==========================================
   ROMANTIC BACKGROUND MUSIC
   ========================================== */

function initializeMusic() {

    const music = $("#background-music");
    const toggle = $("#music-toggle");

    if (!music || !toggle) return;

    music.volume = CONFIG.musicVolume;
    music.loop = true;

    toggle.onclick = toggleMusic;

    music.addEventListener("play", () => {

        toggle.classList.add("playing");
        toggle.textContent = "♫";
        toggle.setAttribute("aria-label", "Pause music");

    });

    music.addEventListener("pause", () => {

        toggle.classList.remove("playing");
        toggle.textContent = "♪";
        toggle.setAttribute("aria-label", "Play music");

    });
}

async function toggleMusic() {

    const music = $("#background-music");

    if (!music) return;

    if (!music.paused) {

        music.pause();
        return;

    }

    try {

        await music.play();

    } catch (error) {

        alert(
            "Background music is not available yet."
        );

    }
}

/* ==========================================
   PAGE 10 - REPLAY ENTIRE SURPRISE
   ========================================== */

function replaySurprise() {

    clearInterval(typingTimer);
    clearTimeout(envelopeTimer);

    envelopeOpened = false;
    giftOpened = false;

    const envelope =
        $("#envelope") ||
        $(".envelope-container");

    if (envelope) {

        envelope.classList.remove("open", "opened");

    }

    const hint = $(".tap-hint");

    if (hint) {

        hint.textContent =
            "Tap the envelope to open";

    }

    $$(".reason-card").forEach(card => {

        card.classList.remove("revealed");

        const front =
            card.querySelector(".reason-front");

        const message =
            card.querySelector(".reason-message");

        if (front) front.hidden = false;
        if (message) message.hidden = true;

        card.setAttribute("aria-expanded", "false");

    });

    $$(".candle").forEach(candle => {

        candle.classList.remove(
            "blown",
            "extinguished",
            "out"
        );

        candle.setAttribute("aria-pressed", "false");

    });

    const wish = $("#generated-wish");

    if (wish) wish.remove();

    const cakeMessage =
        $("#cake-message") ||
        $("#wish-message") ||
        $("#candle-message");

    if (cakeMessage) {
        cakeMessage.hidden = true;
    }

    const gift =
        $("#gift-box") ||
        $(".gift-box");

    if (gift) {

        gift.classList.remove("open", "opened");

    }

    const giftMessage = $("#gift-message");

    if (giftMessage) {

        giftMessage.hidden = true;
        giftMessage.style.display = "none";

    }

    $$("[data-original-text]").forEach(element => {

        element.textContent =
            element.dataset.originalText;

        element.classList.remove("typing");

    });

    confettiParticles = [];

    goToPage(1);
}

/* ==========================================
   MAKE FUNCTIONS AVAILABLE TO HTML
   ========================================== */

window.goToPage = goToPage;
window.nextPage = nextPage;
window.previousPage = previousPage;
window.prevPage = previousPage;
window.openEnvelope = openEnvelope;
window.revealReason = revealReason;
window.blowCandle = blowCandle;
window.blowAllCandles = blowAllCandles;
window.openGift = openGift;
window.toggleMusic = toggleMusic;
window.replaySurprise = replaySurprise;
window.launchConfetti = launchConfetti;

/* ==========================================
   MADE WITH LOVE - SOULFULPAGES
   END OF JAVASCRIPT
   ========================================== */
