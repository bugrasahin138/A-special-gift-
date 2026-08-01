const story = document.getElementById("story");
const photoSection = document.getElementById("photoSection");
const nextArea = document.querySelector(".nextArea");
const music = document.getElementById("music");

nextArea.style.opacity = "0";

// Müziği kaldığı yerden devam ettir
if (music && localStorage.getItem("musicPlaying") === "true") {

    const savedTime = parseFloat(localStorage.getItem("musicTime")) || 0;

    music.currentTime = savedTime;

    music.play().catch(() => {});

    music.addEventListener("timeupdate", () => {
        localStorage.setItem("musicTime", music.currentTime);
    });

}

// Yazıyı kaybet
setTimeout(() => {

    story.style.opacity = "0";

}, 2000);

// Fotoğrafı göster
setTimeout(() => {

    story.style.display = "none";

    photoSection.classList.add("show");

}, 3500);

// Butonu göster
setTimeout(() => {

    nextArea.style.opacity = "1";

}, 5000);