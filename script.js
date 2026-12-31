// --- Game state ---
let hearts = 0;
let hps = 0;
let heartMultiplier = 1;   // raised by flowers
let catnipBoost = 1;       // 10 while catnip is active
let flowersOwned = 0;
let playTimeSeconds = 0;

const COSTS = { petter: 200, flower: 5000, fish: 10000, catnip: 20000 };
const FLOWER_LIMIT = 10;

// --- Elements ---
const $ = (id) => document.getElementById(id);
const heartDisplay = $('heart-count');
const hpsDisplay = $('hps-count');
const catBtn = $('cat-button');
const catImg = $('cat-img');
const petterBtn = $('buy-auto-petter');
const flowerBtn = $('buy-flower');
const fishBtn = $('buy-fish');
const catnipBtn = $('buy-catnip');
const timerDisplay = $('catnip-timer');
const secondsSpan = $('timer-seconds');
const muteBtn = $('mute-btn');
const music = $('bg-music');
music.volume = 0.2;

// --- Preload cat images ---
const catImages = Array.from({ length: 8 }, (_, i) => `position_${i + 1}.png`);
const preloaded = catImages.map((src) => {
    const img = new Image();
    img.src = src;
    return img;
});

// --- Music player ---
// Add songs here. "cover" is an image file in the repo.
const tracks = [
    { file: 'Afloat Again (w Ambulo).mp3', cover: 'cover1.png' },
    { file: 'Purrple Cat - Far From Home.mp3', cover: 'cover2.png' }
];
let trackIndex = 0;
let musicStarted = false;
const playBtn = $('play-btn');
const coverArt = $('cover-art');

// Show the heart if a cover image is missing
coverArt.addEventListener('error', () => { coverArt.src = 'heart.png'; });

function loadTrack(index) {
    // Wraps around at both ends of the list
    trackIndex = (index + tracks.length) % tracks.length;
    const track = tracks[trackIndex];
    music.src = encodeURIComponent(track.file);
    coverArt.src = track.cover;
    $('track-name').textContent = track.file;
}

function playMusic() {
    music.play().catch(console.error);
}

function setPlayButton(icon, label) {
    playBtn.textContent = icon;
    playBtn.title = label;
    playBtn.setAttribute('aria-label', label);
}

function changeTrack(step) {
    loadTrack(trackIndex + step);
    playMusic();
}

music.addEventListener('play', () => { musicStarted = true; setPlayButton('⏸️', 'Pause'); });
music.addEventListener('pause', () => setPlayButton('▶️', 'Play'));
music.addEventListener('ended', () => changeTrack(1));
playBtn.addEventListener('click', () => (music.paused ? playMusic() : music.pause()));
$('prev-btn').addEventListener('click', () => changeTrack(-1));
$('next-btn').addEventListener('click', () => changeTrack(1));
loadTrack(0);

// --- Display ---
const format = (n) => (n >= 1000 ? (n / 1000).toFixed(1) + 'k' : Math.floor(n));

function updateUI() {
    heartDisplay.textContent = format(hearts);
    hpsDisplay.textContent = format(hps);

    const gardenFull = flowersOwned >= FLOWER_LIMIT;
    flowerBtn.textContent = gardenFull
        ? 'Garden full! [10/10]'
        : `Flower (5k) [${flowersOwned}/10]`;

    // Grey out anything that can't be bought right now
    petterBtn.disabled = hearts < COSTS.petter;
    flowerBtn.disabled = gardenFull || hearts < COSTS.flower;
    fishBtn.disabled = hearts < COSTS.fish;
    catnipBtn.disabled = catnipBoost > 1 || hearts < COSTS.catnip;
}

// --- Petting ---
catBtn.addEventListener('click', (event) => {
    hearts += heartMultiplier * catnipBoost;
    updateUI();

    if (!musicStarted) playMusic(); // only auto-starts once, so pause stays paused

    const heart = document.createElement('img');
    heart.src = 'heart.png';
    heart.alt = '';
    heart.className = 'floating-heart';
    // Keyboard presses have no mouse position, so use the cat's centre
    const box = catBtn.getBoundingClientRect();
    const x = event.detail ? event.clientX : box.left + box.width / 2;
    const y = event.detail ? event.clientY : box.top + box.height / 2;
    heart.style.left = `${x - 15}px`;
    heart.style.top = `${y - 15}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
});

muteBtn.addEventListener('click', () => {
    music.muted = !music.muted;
    $('mute-icon').src = music.muted ? 'muted.png' : 'unmuted.png';
    const label = music.muted ? 'Unmute music' : 'Mute music';
    muteBtn.setAttribute('aria-label', label);
    muteBtn.title = label;
});

// --- Upgrades (disabled buttons can't be clicked) ---
petterBtn.addEventListener('click', () => {
    hearts -= COSTS.petter;
    hps += 1;
    updateUI();
});

fishBtn.addEventListener('click', () => {
    hearts -= COSTS.fish;
    hps += 10;
    $('fed-fish-display').style.display = 'block';
    updateUI();
});

flowerBtn.addEventListener('click', () => {
    hearts -= COSTS.flower;
    flowersOwned++;
    heartMultiplier++;

    const flower = document.createElement('img');
    flower.src = 'yellow_flower.png';
    flower.alt = '';
    flower.className = 'flower-item';
    flower.style.left = `${25 + Math.random() * 50}%`;
    flower.style.top = `${75 + Math.random() * 15}%`;
    $('flower-garden').appendChild(flower);
    updateUI();
});

catnipBtn.addEventListener('click', () => {
    hearts -= COSTS.catnip;
    catnipBoost = 10;
    let timeLeft = 120;
    secondsSpan.textContent = timeLeft;
    timerDisplay.hidden = false;
    updateUI();

    const countdown = setInterval(() => {
        secondsSpan.textContent = --timeLeft;
        if (timeLeft <= 0) {
            clearInterval(countdown);
            catnipBoost = 1;
            timerDisplay.hidden = true;
            updateUI();
        }
    }, 1000);
});

// --- Timers ---
setInterval(() => {
    hearts += hps;
    updateUI();
}, 1000);

// The cat evolves every 10 minutes
setInterval(() => {
    playTimeSeconds += 60;
    const stage = Math.min(Math.floor(playTimeSeconds / 600), catImages.length - 1);
    if (catImg.getAttribute('src') !== catImages[stage]) catImg.src = catImages[stage];
}, 60000);

updateUI();
