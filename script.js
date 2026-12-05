
// MEMPERBESAR FOTO GALLERY

const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach(function(image) {
    image.addEventListener("click", function() {
        const lightbox = document.getElementById("lightbox");
        const lightboxImg = document.getElementById("lightbox-img");

        lightboxImg.src = image.src;
        lightbox.style.display = "flex";
    });
});

// MENUTUP FOTO DENGAN SIMBOL

document.getElementById("close").onclick = function() {
    document.getElementById("lightbox").style.display = "none";
};

// MENUTUP FOTO JIKA KLIK BAGIAN GELAP

document.getElementById("lightbox").onclick = function(event) {
    if (event.target === this) {
        this.style.display = "none";
    }
};

// MUSIK LATAR WEBSITE

const music = document.getElementById("background-music");
const playButton = document.getElementById("playMusic");
const pauseButton = document.getElementById("pauseMusic");
const volumeControl = document.getElementById("volumeControl");

music.volume = 0.5;

// TOMBOL PLAY

playButton.addEventListener("click", async function() {
    try {
        await music.play();
    } catch (error) {
        console.error("Gagal memutar musik:", error);
        alert("Musik gagal diputar. Periksa file musik.");
    }
});

// TOMBOL PAUSE

pauseButton.addEventListener("click", function() {
    music.pause();
});

// PENGATUR VOLUME

volumeControl.addEventListener("input", function() {
    music.volume = Number(volumeControl.value);
});
