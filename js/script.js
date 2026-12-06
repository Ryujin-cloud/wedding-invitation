
/* =================================
   WEDDING INVITATION
   JAVASCRIPT
================================= */

// 1. OPEN INVITATION

const openButton = document.getElementById("openInvitation");

const invitation = document.getElementById("invitation");

if (openButton && invitation) {
    openButton.addEventListener("click", function () {
        invitation.style.display = "block";

        document.body.style.overflow = "auto";

        invitation.scrollIntoView({
            behavior: "smooth"
        });
    });
}


// 2. WEDDING COUNTDOWN

// Ganti tanggal ini dengan tanggal
// pernikahan yang sebenarnya.

const weddingDate = new Date(
    "2027-06-20T08:00:00"
).getTime();

function updateCountdown() {

    const countdown = document.getElementById("countdown");

    if (!countdown) return;

    const now = new Date().getTime();

    const distance = weddingDate - now;

    if (distance <= 0) {
        countdown.innerHTML = `
            <p>Hari bahagia telah tiba!</p>
        `;
        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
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

updateCountdown();

setInterval(updateCountdown, 1000);


// 3. BACKGROUND MUSIC

const music = new Audio(
    "assets/music/wedding.mp3"
);

music.loop = true;

const musicButton = document.getElementById("musicButton");

if (musicButton) {

    musicButton.addEventListener("click", function () {

        if (music.paused) {

            music.play()
                .then(() => {
                    musicButton.textContent = "PAUSE MUSIC";
                })
                .catch(() => {
                    musicButton.textContent = "PLAY MUSIC";
                });

        } else {

            music.pause();

            musicButton.textContent = "PLAY MUSIC";
        }

    });
}
