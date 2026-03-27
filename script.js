<script>
// ✍️ Typing effect
const text = "Dimpy, I'm really sorry... You mean everything to me ❤️";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 50);
    }
}

window.onload = typeEffect;


// 💕 Floating hearts generator
setInterval(() => {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-10px";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";
    heart.style.opacity = 0.7;
    heart.style.animation = "floatUp 6s linear";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}, 400);


// 🎯 Cute button interaction
function showMessage() {
    const msg = document.getElementById("message");
    msg.style.display = "block";
    msg.innerHTML = "Yay! I’ll spend every moment making you smile again 💕";

    // Confetti hearts burst
    for (let i = 0; i < 20; i++) {
        let heart = document.createElement("div");
        heart.innerHTML = "💗";
        heart.style.position = "fixed";
        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.fontSize = "20px";
        heart.style.transform = `translate(${Math.random()*200-100}px, ${Math.random()*200-100}px)`;
        heart.style.transition = "1s ease-out";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 1000);
    }
}


// 🎶 Optional background music (click to play)
function playMusic() {
    const audio = document.getElementById("bg-music");
    audio.play();
}
</script>