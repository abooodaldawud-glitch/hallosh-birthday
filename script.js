```javascript
// =====================
// LOADING SCREEN
// =====================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loading-screen").style.display = "none";

    }, 3000);

});


// =====================
// PASSWORD
// =====================

const CORRECT_PASSWORD = "230806";

function checkPassword() {

    const input = document.getElementById("password").value;

    const error = document.getElementById("error-message");

    if (input === CORRECT_PASSWORD) {

        error.textContent = "";

        showPage("welcome-page");

    } else {

        error.textContent = "That's not the secret code";

    }

}


// =====================
// PAGE NAVIGATION
// =====================

const pages = document.querySelectorAll(".page");

const pageOrder = [
    "login-page",
    "welcome-page",
    "question1-page",
    "songs-page",
    "question2-page",
    "gifts-page",
    "question3-page",
    "letter-page",
    "video-page"
];

function showPage(id) {

    pages.forEach(page => {

        page.classList.remove("active");

    });

    document.getElementById(id).classList.add("active");

    updateProgress(id);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

function nextPage(id) {

    showPage(id);

}


// =====================
// PROGRESS BAR
// =====================

function updateProgress(currentPageId) {

    const currentIndex = pageOrder.indexOf(currentPageId);

    const percentage =
        ((currentIndex + 1) / pageOrder.length) * 100;

    document.getElementById("progress-bar").style.width =
        percentage + "%";

}


// =====================
// BIRTHDAY COUNTDOWN
// =====================

function updateBirthdayCounter() {

    const counter =
        document.getElementById("birthday-counter");

    if (!counter) return;

    const today = new Date();

    let nextBirthday = new Date(
        today.getFullYear(),
        7,
        23
    );

    if (today > nextBirthday) {

        nextBirthday = new Date(
            today.getFullYear() + 1,
            7,
            23
        );

    }

    const difference =
        nextBirthday - today;

    const days =
        Math.ceil(
            difference /
            (1000 * 60 * 60 * 24)
        );

    if (days === 0) {

        counter.innerHTML =
            "Today Is HALLOSH's Birthday";

    } else {

        counter.innerHTML =
            days + " Days";

    }

}

updateBirthdayCounter();

setInterval(
    updateBirthdayCounter,
    60000
);


// =====================
// LETTER
// =====================

function openLetter() {

    const letter =
        document.getElementById("letter-content");

    if (letter.style.display === "block") {

        letter.style.display = "none";

    } else {

        letter.style.display = "block";

        letter.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// =====================
// FINAL MESSAGE
// =====================

function showEnding() {

    const ending =
        document.getElementById("final-message");

    ending.style.display = "block";

    createConfetti();

    ending.scrollIntoView({
        behavior: "smooth"
    });

}


// =====================
// FLOATING HEARTS
// =====================

function createHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "♥";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (12 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document
        .querySelector(".hearts-container")
        .appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}

setInterval(
    createHeart,
    600
);


// =====================
// CONFETTI
// =====================

function createConfetti() {

    for (let i = 0; i < 150; i++) {

        const confetti =
            document.createElement("div");

        confetti.style.position = "fixed";

        confetti.style.width = "10px";

        confetti.style.height = "10px";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top = "-20px";

        confetti.style.borderRadius = "50%";

        const colors = [
            "#ffd6e7",
            "#dff5ff",
            "#ffffff",
            "#7ec8ff"
        ];

        confetti.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];

        confetti.style.zIndex = "9999";

        document.body.appendChild(confetti);

        const duration =
            3000 +
            Math.random() * 3000;

        confetti.animate(
            [
                {
                    transform:
                        "translateY(0px) rotate(0deg)"
                },
                {
                    transform:
                        `translateY(${window.innerHeight + 100}px)
                         rotate(${720 + Math.random() * 720}deg)`
                }
            ],
            {
                duration: duration,
                easing: "linear"
            }
        );

        setTimeout(() => {

            confetti.remove();

        }, duration);

    }

}


// =====================
// ENTER KEY SUPPORT
// =====================

document.addEventListener("DOMContentLoaded", () => {

    const passwordInput =
        document.getElementById("password");

    if (passwordInput) {

        passwordInput.addEventListener(
            "keypress",
            function (event) {

                if (event.key === "Enter") {

                    checkPassword();

                }

            }
        );

    }

});


// =====================
// INITIAL PROGRESS
// =====================

updateProgress("login-page");
```
