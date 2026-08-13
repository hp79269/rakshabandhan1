function openSurprise() {

    const welcome = document.getElementById("welcome");
    const mainContent = document.getElementById("mainContent");

    // Hide welcome screen
    welcome.style.opacity = "0";

    setTimeout(() => {

        welcome.style.display = "none";

        mainContent.classList.remove("hidden");

        // Scroll to top
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        // Start heart animation
        createHearts();

    }, 700);
}


function createHearts() {

    const hearts = ["❤️", "💖", "💕", "✨", "🌸"];

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("div");

        heart.classList.add("floating-heart");

        heart.innerHTML =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }
}