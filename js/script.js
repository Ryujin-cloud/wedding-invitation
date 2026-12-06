
/* ==========================================
   CELESTIAL ROYAL WEDDING
   MAIN JAVASCRIPT
========================================== */

// ELEMENTS

const openButton = document.getElementById("openInvitation");
const invitation = document.getElementById("invitation");
const countdown = document.getElementById("countdown");
const musicButton = document.getElementById("musicButton");


// ==========================================
// 1. WEDDING MUSIC
// ==========================================

const music = new Audio("assets/music/wedding.mp3");

music.loop = true;
music.preload = "none";

let musicStarted = false;


// MUSIC PLAY / PAUSE

function toggleMusic() {

    if (music.paused) {

        music.play()
            .then(() => {
                musicButton.textContent = "Ⅱ";
                musicButton.setAttribute("aria-pressed", "true");
                musicStarted = true;
            })
            .catch(error => {
                console.error("Music error:", error);
                musicButton.textContent = "♪";
            });

    } else {

        music.pause();

        musicButton.textContent = "♪";
        musicButton.setAttribute("aria-pressed", "false");
    }
}

if (musicButton) {

    musicButton.hidden = true;

    musicButton.addEventListener("click", toggleMusic);
}


// ==========================================
// 2. OPEN INVITATION
// ==========================================

if (openButton && invitation) {

    openButton.addEventListener("click", function () {

        invitation.style.display = "block";

        document.body.style.overflow = "auto";

        openButton.disabled = true;
        openButton.textContent = "WELCOME";

        if (musicButton) {
            musicButton.hidden = false;
        }

        invitation.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        // Try starting music after user interaction

        if (!musicStarted) {
            music.play()
                .then(() => {
                    musicButton.textContent = "Ⅱ";
                    musicButton.setAttribute("aria-pressed", "true");
                    musicStarted = true;
                })
                .catch(() => {
                    musicButton.textContent = "♪";
                });
        }

    });

}


// ==========================================
// 3. WEDDING COUNTDOWN
// ==========================================

// DEMO DATE
// Change when actual wedding details are available.

const weddingDate = new Date(
    "2027-06-20T08:00:00+08:00"
).getTime();


function updateCountdown() {

    if (!countdown) return;

    const now = Date.now();

    const distance = weddingDate - now;

    if (distance <= 0) {

        countdown.innerHTML = `
            <p>Our Special Day Has Arrived!</p>
        `;

        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    countdown.innerHTML = `
        <p>Counting Down To Our Wedding</p>

        <div class="timer">

            <div>
                <strong>${days}</strong>
                <span>Days</span>
            </div>

            <div>
                <strong>${hours}</strong>
                <span>Hours</span>
            </div>

            <div>
                <strong>${minutes}</strong>
                <span>Minutes</span>
            </div>

            <div>
                <strong>${seconds}</strong>
                <span>Seconds</span>
            </div>

        </div>
    `;
}


// INITIALIZE COUNTDOWN

updateCountdown();

setInterval(updateCountdown, 1000);


// ==========================================
// 4. CONSOLE INFORMATION
// ==========================================

console.log(
    "Celestial Royal Wedding website initialized."
);
