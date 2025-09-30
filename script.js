const playButton = document.getElementById('play-button');
const musicButton = document.getElementById('music-button');
const musicIcon = document.getElementById('music-icon');

let isMusicOn = false; // Inisialisasi awal: musik mati
let music = new Audio('background_music.mp3');

music.loop = true;

// Fungsi untuk mengatur status musik dan ikon
function setMusicState(isOn) {
    isMusicOn = isOn;
    localStorage.setItem('isMusicOn', isOn); // Simpan status ke localStorage
    musicIcon.textContent = isOn ? '🎵' : '🔇';
    if (isOn) {
        music.play();
    } else {
        music.pause();
    }
}

// Saat halaman dimuat (halaman pertama)
document.addEventListener('DOMContentLoaded', () => {
    // Inisialisasi: musik mati
    setMusicState(false);
});

playButton.addEventListener('click', () => {
    // Simpan status musik ke localStorage (mati saat ini)
    localStorage.setItem('isMusicOn', false);

    // Pindah ke halaman game
    window.location.href = 'game.html';
});

musicButton.addEventListener('click', () => {
    // Toggle status musik
    setMusicState(!isMusicOn);
});

// Fungsi untuk memulai animasi nama pembuat
function startCreatorAnimation() {
    const creatorTextElement = document.querySelector('.creator-text');
    const creatorCursorElement = document.querySelector('.creator-cursor');
    const creatorNameElement = document.getElementById('creator-name');
    const creatorFullText = 'Pembuat: Muhammad al Kafi';

    creatorTextElement.textContent = '';
    creatorNameElement.classList.remove('creator-slide-in');
    creatorNameElement.style.opacity = 0;
    creatorNameElement.style.transform = 'translateY(20px)';

    let creatorCharIndex = 0;
    const creatorTypingSpeed = 70;

    function typeCreatorName() {
        if (creatorCharIndex < creatorFullText.length) {
            creatorTextElement.textContent += creatorFullText.charAt(creatorCharIndex);
            creatorCharIndex++;
            setTimeout(typeCreatorName, creatorTypingSpeed);
        } else {
            creatorCursorElement.style.display = 'none';
            creatorNameElement.classList.add('creator-slide-in');
            creatorNameElement.style.opacity = 1;
            creatorNameElement.style.transform = 'translateY(0)';

            setTimeout(startTitleAnimation, 500);
        }
    }

    typeCreatorName();
}

// Animasi Ketik Ulang Judul
function startTitleAnimation() {
    const titleTextElement = document.querySelector('.title-text');
    const titleCursorElement = document.querySelector('.creator-cursor');
    const titleFullText = 'Air Hockey';
    titleTextElement.textContent = '';

    let titleCharIndex = 0;
    const titleTypingSpeed = 100;
    let isTitleTyping = true; // Tambahkan flag

    function typeTitle() {
        if (titleCharIndex < titleFullText.length && isTitleTyping) {
            titleTextElement.textContent += titleFullText.charAt(titleCharIndex);
            titleCharIndex++;
            setTimeout(typeTitle, titleTypingSpeed);
        } else {
            titleCursorElement.style.display = 'none';
            isTitleTyping = false; // Set flag menjadi false
        }
    }

    typeTitle(); // Memulai animasi judul
}

startCreatorAnimation(); // Memulai animasi nama pembuat terlebih dahulu
