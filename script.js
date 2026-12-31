// --- 1. Variables ---
let hearts = 0;
let hps = 0;

let heartMultiplier = 1; 
let fishOwned = 0;
let autoPetterCost = 200;
let flowersOwned = 0;
const flowerLimit = 10;
const flowerCost = 5000;
const flowerBtn = document.getElementById('buy-flower');
const flowerGarden = document.getElementById('flower-garden');
// Your multiplier variable is already heartMultiplier, we'll just add to it!
const muteBtn = document.getElementById('mute-btn');
const music = document.getElementById('bg-music');

// --- 2. HTML Elements ---
const heartDisplay = document.getElementById('heart-count');
const hpsDisplay = document.getElementById('hps-count');
const catBtn = document.getElementById('cat-button');
const upgradeBtn = document.getElementById('buy-auto-petter');
const catnipBtn = document.getElementById('buy-catnip');
const fishBtn = document.getElementById('buy-fish');
const timerDisplay = document.getElementById('catnip-timer');
const secondsSpan = document.getElementById('timer-seconds');

// --- 3. Main Cat Clicking Logic ---
catBtn.addEventListener('click', (event) => {
    // Math: Uses the multiplier (1 or 10)
    hearts += (1 * heartMultiplier);
    updateUI();
    
    // 1. Start the music on the first click
    const music = document.getElementById('bg-music');
    if (music.paused) {
        music.play();
        music.volume = 0.2; // Sets volume to 20% so it's not too loud!
    }

    // Visual: Floating Heart
    const heartPop = document.createElement('div');
    heartPop.classList.add('floating-heart');
    heartPop.innerHTML = `<img src="https://media.discordapp.net/attachments/1494992672656461975/1494998026383523870/Untitled_design.png?ex=69e4a4e9&is=69e35369&hm=4737bf383aa471280d6337d1209fe29ce5e7c7f7c50dc8d92e0dcf12127d4dce&=&format=webp&quality=lossless&width=715&height=715" width="25" height="25">`;
    heartPop.style.left = (event.clientX - 15) + 'px';
    heartPop.style.top = (event.clientY - 15) + 'px';
    document.body.appendChild(heartPop);

    setTimeout(() => { heartPop.remove(); }, 1000);

    if (heartMultiplier > 1) {
        console.log("CRITICAL PET!"); 
    }
});

muteBtn.addEventListener('click', () => {
    music.muted = !music.muted;
    muteBtn.innerText = music.muted ? '🔇' : '🔊';

    const label = music.muted ? 'Unmute music' : 'Mute music';
    muteBtn.setAttribute('aria-label', label);
    muteBtn.title = label;
});

// --- 4. Upgrades ---

// Auto-Petter (+1 HPS)
upgradeBtn.addEventListener('click', () => {
    if (hearts >= autoPetterCost) {
        hearts -= autoPetterCost;
        hps += 1;
        updateUI();
    }
});

fishBtn.addEventListener('click', () => {
    if (hearts >= 10000) {
        hearts -= 10000;
        hps += 10; 
        fishOwned++; 

        // 1. Show the fish image
        const fedFish = document.getElementById('fed-fish-display');
        if (fedFish) {
            fedFish.style.display = "block"; // Just set it to block every time
        }

        // 2. Update the UI
        updateUI(); 
    } else {
        alert("Not enough hearts for a fish! 🐟");
    }
});

// Buy Catnip (10x Multiplier)
catnipBtn.addEventListener('click', () => {
    if (hearts >= 20000) {
        hearts -= 20000;
        heartMultiplier = 10;
        updateUI();

        catnipBtn.disabled = true;
        catnipBtn.style.opacity = "0.5";
        timerDisplay.style.display = "block";

        let timeLeft = 120;
        let countdown = setInterval(() => {
            timeLeft--;
            secondsSpan.innerText = timeLeft;

            if (timeLeft <= 0) {
                clearInterval(countdown);
                heartMultiplier = 1;
                catnipBtn.disabled = false;
                catnipBtn.style.opacity = "1";
                timerDisplay.style.display = "none";
                alert("The catnip wore off!");
            }
        }, 1000);
    } else {
        alert("Not enough hearts for catnip!");
    }
});

// --- 5. Core Functions ---

function updateUI() {
    // 1. Format the heart display to show 'k' for thousands
    if (hearts >= 1000) {
        // Shows 1 decimal place, e.g., 10,500 becomes 10.5k
        heartDisplay.innerText = (hearts / 1000).toFixed(1) + "k";
    } else {
        // Shows the normal number if under 1,000
        heartDisplay.innerText = Math.floor(hearts);
    }
    
   // 2. Update the Hearts Per Second (Now with 'k' formatting!)
    if (hps >= 1000) {
        hpsDisplay.innerText = (hps / 1000).toFixed(1) + "k";
    } else {
        hpsDisplay.innerText = hps;
    }

    // 3. Update the button text
    upgradeBtn.innerText = `Auto-Petter (Cost: ${autoPetterCost} Hearts)`;
    
    // Keep the flower button consistent
    if (flowersOwned < 10) {
        flowerBtn.innerText = `Flower (Cost: 5k) [${flowersOwned}/10]`;
    }
    
}

// The Idle Loop
setInterval(() => {
    hearts += hps;
    updateUI();
}, 1000);

// --- Cat Progression Logic ---

// 1. List your 8 images here in order
const catImages = [
    'position_1.png', 'position_2.png', 'position_3.png', 'position_4.png',
    'position_5.png', 'position_6.png', 'position_7.png', 'position_8.png'
];

let playTimeSeconds = 0; 

// 2. The function that swaps the image
function checkCatEvolution() {
    playTimeSeconds += 60; // We will run this every minute

    // Calculate which "hour" we are in (0 to 7)
    let currentHour = Math.floor(playTimeSeconds / 600); 

    // Safety check: Don't go past the 8th image
    if (currentHour < catImages.length) {
        // Change the 'src' of your cat image
        // Make sure your cat's HTML tag has id="cat-img"
        document.getElementById('cat-img').src = catImages[currentHour];
    }
}

flowerBtn.addEventListener('click', () => {
    if (hearts >= 5000 && flowersOwned < 10) {
        hearts -= 5000;
        flowersOwned++;
        heartMultiplier += 1; // Increases your click power!

        // 1. Create the flower element
        const flowerImg = document.createElement('img');
        
        // 2. Set your image source (replace with your actual link)
        flowerImg.src = 'yellow_flower.png';
        flowerImg.classList.add('flower-item');

        // 3. GENERATE RANDOM POSITION
        // We use percentages so it works on any screen size
        const randomX = Math.floor(Math.random() * 50) + 25;
        const randomY = Math.floor(Math.random() * 15) + 70;
        
        flowerImg.style.left = randomX + "%";
        flowerImg.style.top = randomY + "%";

        // 4. Add it to the garden container
        const flowerGarden = document.getElementById('flower-garden');
        flowerGarden.appendChild(flowerImg);

        // 5. Update the button and UI
        if (flowersOwned === 10) {
            flowerBtn.innerText = "Garden Full! [10/10]";
            flowerBtn.disabled = true;
            flowerBtn.style.opacity = "0.5";
        } else {
            flowerBtn.innerText = `Flower (Cost: 5k) [${flowersOwned}/10]`;
        }

        updateUI();
    } else if (flowersOwned >= 10) {
        alert("Your garden is already full of flowers!");
    } else {
        alert("You need 5,000 hearts for a flower!");
    }
});

setInterval(checkCatEvolution, 60000);

console.log("NEW SCRIPT LOADED", { hearts, hps });
