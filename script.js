const surpriseBtn = document.getElementById("surpriseBtn");

surpriseBtn.addEventListener("click", function () {

    document.querySelector(".welcome-container").innerHTML = `

        <div class="small-text">TODAY IS YOUR SPECIAL DAY</div>

        <h1>Happy Birthday <span>Srity</span>! ❤️</h1>

        <p class="message">
            May your life always be filled with happiness,
            love and beautiful moments.
        </p>

        <div class="special-photo">
            <div class="photo-frame">
                <img src="images/srity.webp" alt="Srity">
            </div>

            <h2>A Beautiful Smile ❤️</h2>
            <p>A Special Person, A Beautiful Memory.</p>
        </div>

        <div class="birthday-cake">
            <div class="candle">🕯️</div>
            <div class="cake-top"></div>
            <div class="cake-middle"></div>
            <div class="cake-bottom"></div>
        </div>

        <p class="message">
            You are someone truly special.
            Keep smiling always! ❤️
        </p>

        <button id="letterBtn" aria-expanded="false">
            💌 READ MY LETTER
        </button>

        <div class="letter-envelope" id="letterEnvelope">

            <div class="envelope-back"></div>
            <div class="envelope-letter">💌</div>
            <div class="envelope-flap"></div>
            <div class="envelope-front"></div>
            <div class="envelope-heart">❤️</div>

        </div>

        <div id="letterBox" class="letter-box">

            <div class="letter-decoration">💌</div>

            <h2>প্রিয় Srity ❤️</h2>

            <div class="letter-divider">✦ ───── ✦</div>

            <p>জানো Srity,</p>

            <p>
                জীবনে কিছু মানুষ থাকে,
                যারা অজান্তেই অনেক বেশি বিশেষ হয়ে ওঠে।
                তুমি আমার কাছে তেমনই একজন।
            </p>

            <p>
                তোমার এই বিশেষ দিনে মন থেকে প্রার্থনা করি,
                তোমার জীবনের প্রতিটি মুহূর্ত আনন্দে ভরে উঠুক।
                তোমার সব স্বপ্ন পূরণ হোক,
                আর মুখের হাসিটা সবসময় অটুট থাকুক।
            </p>

            <p>
                হয়তো সব অনুভূতি ভাষায় প্রকাশ করা যায় না,
                তবুও কিছু মানুষ হৃদয়ের খুব কাছের হয়ে থাকে।
                তুমি তাদেরই একজন।
            </p>

            <p>
                সবসময় ভালো থেকো, হাসিখুশি থেকো।
                তোমার আগামী দিনগুলো সুন্দর হোক।
            </p>

            <h3>শুভ জন্মদিন, Srity! ❤️</h3>

            <div class="letter-signature">
                অনেক শুভকামনায়,<br>
                <span>তোমার একজন শুভাকাঙ্ক্ষী ❤️</span>
            </div>

        </div>

        <div class="footer-text">
            Made with love, just for you.
        </div>

    `;
    playBirthdayVoice();

});


// Floating Hearts

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);

}

setInterval(createHeart, 700);


// Envelope Opening Animation

document.addEventListener("click", function (event) {

    if (!event.target.closest("#letterBtn")) return;

    const envelope = document.getElementById("letterEnvelope");
    const letter = document.getElementById("letterBox");
    const button = document.getElementById("letterBtn");

    if (!envelope || !letter) return;

    if (!envelope.classList.contains("visible")) {

        button.disabled = true;

        envelope.classList.add("visible");

        setTimeout(() => {
            envelope.classList.add("opened");
        }, 300);

        setTimeout(() => {

            letter.classList.add("show");

            button.innerHTML = "💌 CLOSE MY LETTER";
            button.setAttribute("aria-expanded", "true");
            button.disabled = false;

            letter.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 1500);

    } else {

        button.disabled = true;

        letter.classList.remove("show");
        envelope.classList.remove("opened");

        button.innerHTML = "💌 READ MY LETTER";
        button.setAttribute("aria-expanded", "false");

        setTimeout(() => {

            envelope.classList.remove("visible");
            button.disabled = false;

        }, 900);

    }

});
function playBirthdayVoice() {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const voices = window.speechSynthesis.getVoices();

    const femaleVoice = voices.find(voice =>
        /zira|samantha|aria|jenny|female/i.test(voice.name)
    );

    const message = new SpeechSynthesisUtterance(
        "Happy Birthday 2..you... Happy Birthday dear..Srity... "
    );

    if (femaleVoice) {
        message.voice = femaleVoice;
    }

    message.lang = "en-US";
    message.rate = 0.7;
    message.pitch = 1.6;
    message.volume = 1;

    window.speechSynthesis.speak(message);
}