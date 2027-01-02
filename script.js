// --- Game state ---
let hearts = 50000;
let hps = 0;
let editMode = false;      // things can only be moved while this is true
let heartMultiplier = 1;   // raised by flowers
let catnipBoost = 1;       // 10 while catnip is active
let flowersOwned = 0;
let fishOwned = 0;

const ITEM_LIFETIME = 8 * 60 * 1000; // fish and string vanish after 8 minutes
const COSTS = { petter: 200, flower: 5000, fish: 10000, catnip: 20000 };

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


// --- Music player ---
// Add songs here. "cover" is an image file in the repo.
const tracks = [
    { file: 'Afloat Again (w Ambulo).mp3', cover: 'images/cover1.png' },
    { file: 'Purrple Cat - Far From Home.mp3', cover: 'images/cover2.png' }
];
let trackIndex = 0;
let musicStarted = false;
const playBtn = $('play-btn');
const coverArt = $('cover-art');

// Show the heart if a cover image is missing
coverArt.addEventListener('error', () => { coverArt.src = heartSprite; });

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

// Built-in pause icon (swap for 'images/pause.png' if you upload your own)
const PAUSE_ICON = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="4" y="2" width="6" height="20" rx="2"/><rect x="14" y="2" width="6" height="20" rx="2"/></svg>');

function setPlayButton(icon, label) {
    $('play-icon').src = icon;
    playBtn.title = label;
    playBtn.setAttribute('aria-label', label);
}

function changeTrack(step) {
    loadTrack(trackIndex + step);
    playMusic();
}

music.addEventListener('play', () => { musicStarted = true; setPlayButton(PAUSE_ICON, 'Pause'); });
music.addEventListener('pause', () => setPlayButton('images/play_skip.png', 'Play'));
music.addEventListener('ended', () => changeTrack(1));
playBtn.addEventListener('click', () => (music.paused ? playMusic() : music.pause()));
$('prev-btn').addEventListener('click', () => changeTrack(-1));
$('next-btn').addEventListener('click', () => changeTrack(1));
loadTrack(0);

// --- Display ---
const format = (n) => (n >= 1000 ? (n / 1000).toFixed(1) + 'k' : Math.floor(n));

function updateUI() {
    if (typeof refreshDecor === 'function') refreshDecor();

    heartDisplay.textContent = format(hearts);
    hpsDisplay.textContent = format(hps);

    $('flower-count').textContent = `x${flowersOwned}`;
    $('fish-count').textContent = `x${fishOwned}`;

    // Grey out anything that can't be bought right now
    petterBtn.disabled = hearts < COSTS.petter;
    flowerBtn.disabled = hearts < COSTS.flower;
    fishBtn.disabled = hearts < COSTS.fish;
    catnipBtn.disabled = catnipBoost > 1 || hearts < COSTS.catnip;
}

// --- Petting ---
catBtn.addEventListener('click', (event) => {
    hearts += heartMultiplier * catnipBoost;
    updateUI();

    if (!musicStarted) playMusic(); // only auto-starts once, so pause stays paused

    const heart = document.createElement('img');
    heart.src = heartSprite;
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
    $('mute-icon').src = music.muted ? 'images/muted.png' : 'images/unmuted.png';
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
    fishOwned++;

    // Each new fish sits a bit higher than the last; a new pile starts every 6
    const spot = fishOwned - 1;
    const fish = document.createElement('img');
    fish.src = fishSprite;
    fish.alt = 'A fish for the cat';
    fish.className = 'fish';
    fish.style.right = `${-40 - Math.floor(spot / 6) * 40}px`;
    fish.style.bottom = `${-20 + (spot % 6) * 18}px`;
    $('cat-container').appendChild(fish);
    makeDraggable(fish);
    setTimeout(() => fish.remove(), ITEM_LIFETIME);
    updateUI();
});

flowerBtn.addEventListener('click', () => {
    hearts -= COSTS.flower;
    flowersOwned++;
    heartMultiplier++;

    const flower = document.createElement('img');
    flower.src = stringSprite;
    flower.alt = '';
    flower.className = 'flower-item unplaced';
    flower.title = 'Drag me to where you want me';
    flower.style.left = `${25 + Math.random() * 50}%`;
    flower.style.top = `${75 + Math.random() * 15}%`;
    document.body.appendChild(flower);
    setTimeout(() => flower.remove(), ITEM_LIFETIME);
    makeDraggable(flower, {
        once: true,
        onPlaced: () => { flower.classList.remove('unplaced'); flower.title = ''; }
    });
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


updateUI();

// --- Dragging ---
// Stops the browser dragging a see-through "ghost" copy of any image
document.addEventListener('dragstart', (event) => event.preventDefault());

// Keeps a position inside the screen
function moveTo(el, x, y) {
    const maxX = window.innerWidth - el.offsetWidth;
    const maxY = window.innerHeight - el.offsetHeight;
    el.style.left = `${Math.max(0, Math.min(x, maxX))}px`;
    el.style.top = `${Math.max(0, Math.min(y, maxY))}px`;
}

function makeDraggable(el, { once = false, onPlaced } = {}) {
    let start = null;
    let dragged = false;
    let locked = false;

    el.addEventListener('pointerdown', (event) => {
        if (!editMode || locked || event.button !== 0) return;
        const box = el.getBoundingClientRect();
        start = {
            x: event.clientX,
            y: event.clientY,
            dx: event.clientX - box.left,
            dy: event.clientY - box.top
        };
        dragged = false;
        el.setPointerCapture(event.pointerId);
    });

    el.addEventListener('pointermove', (event) => {
        if (!start) return;
        // Small wobbles still count as a click (so petting works)
        if (!dragged && Math.hypot(event.clientX - start.x, event.clientY - start.y) < 6) return;

        if (!dragged) {
            dragged = true;
            // Hold the cat's space open so the layout doesn't jump
            if (el === catBtn) {
                const holder = $('cat-container');
                holder.style.minWidth = `${holder.offsetWidth}px`;
                holder.style.minHeight = `${holder.offsetHeight}px`;
            }
            Object.assign(el.style, {
                width: `${el.offsetWidth}px`,
                position: 'fixed',
                right: 'auto',
                bottom: 'auto',
                margin: '0'
            });
        }
        moveTo(el, event.clientX - start.dx, event.clientY - start.dy);
    });

    const drop = () => {
        if (!start) return;
        start = null;
        if (dragged && once) {
            locked = true;
            el.style.pointerEvents = 'none';
            if (onPlaced) onPlaced();
        }
        // The click event fires right after this, so reset a moment later
        setTimeout(() => { dragged = false; }, 0);
    };
    el.addEventListener('pointerup', drop);
    el.addEventListener('pointercancel', drop);

    // A drag shouldn't count as a pet
    el.addEventListener('click', (event) => {
        if (dragged) event.stopImmediatePropagation();
    }, true);
}

makeDraggable(catBtn);

// --- Shop menu ---
const shopBtn = $('shop-btn');
const shopPanel = $('shop-panel');

shopBtn.addEventListener('click', () => {
    shopPanel.hidden = !shopPanel.hidden;
    shopBtn.setAttribute('aria-expanded', String(!shopPanel.hidden));
    shopBtn.setAttribute('aria-label', shopPanel.hidden ? 'Open shop' : 'Close shop');
});

// --- Blinking ---
catImg.src = catOpenSprite;

function blink() {
    catImg.src = catClosedSprite;
    setTimeout(() => {
        catImg.src = catOpenSprite;
        setTimeout(blink, 2000 + Math.random() * 4000); // wait 2-6 seconds
    }, 150);
}
setTimeout(blink, 2000);

// Keep dragged things on screen if the window shrinks
window.addEventListener('resize', () => {
    document.querySelectorAll('#cat-button, .fish, .flower-item, .furniture').forEach((el) => {
        if (el.style.position === 'fixed') {
            moveTo(el, parseFloat(el.style.left), parseFloat(el.style.top));
        }
    });
});

// --- Volume slider ---
$('volume').addEventListener('input', (event) => {
    music.volume = Number(event.target.value);
});
