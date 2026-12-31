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
    if (music.muted) {
        music.muted = false;
        muteBtn.innerText = "🔊 Music On";
    } else {
        music.muted = true;
        muteBtn.innerText = "🔇 Music Off";
    }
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
    'https://media.discordapp.net/attachments/1494992672656461975/1495445214238736434/1.png?ex=69e64563&is=69e4f3e3&hm=3d0a07968c5b7f947ca5580b4535e3cacba5112c019fba92fa8eb9f27db44af0&=&format=webp&quality=lossless&width=715&height=715', // Start
    'https://media.discordapp.net/attachments/1494992672656461975/1495445242143572129/2.png?ex=69e64569&is=69e4f3e9&hm=9ffcb460c9d631fd1404b41b06fc3e196262c047e01048549583c2bc07cecefc&=&format=webp&quality=lossless&width=715&height=715', // After 1 hour
    'https://media.discordapp.net/attachments/1494992672656461975/1495445265027432651/3.png?ex=69e6456f&is=69e4f3ef&hm=6a1895e68f1afaec71a59b175dd12aebc638acf3858f09ec675c4cbd5fd0a06a&=&format=webp&quality=lossless&width=350&height=350', // After 2 hours
    'https://media.discordapp.net/attachments/1494992672656461975/1495445290193260685/4.png?ex=69e64575&is=69e4f3f5&hm=2ae80f8a9a5362c943ca619f3b39a00a16ad57f629c8b15a7c61d0389765804e&=&format=webp&quality=lossless&width=715&height=715',
    'https://media.discordapp.net/attachments/1494992672656461975/1495445310338502726/5.png?ex=69e6457a&is=69e4f3fa&hm=b90ac482ee9d23b86eb5eb624789c8f89316144aa0c970a60558084df15f1de8&=&format=webp&quality=lossless&width=715&height=715',
    'https://media.discordapp.net/attachments/1494992672656461975/1495445362071306470/7.png?ex=69e64586&is=69e4f406&hm=5b725c017cafd0d1653a55c76a49eef016c0220c53f5ece4f9426cba47abc00d&=&format=webp&quality=lossless&width=715&height=715',
    'https://media.discordapp.net/attachments/1494992672656461975/1495445386309931058/8.png?ex=69e6458c&is=69e4f40c&hm=a2add164a9400f029461cd61fc8a1d5fcdfe8d9186ef069ddd9f39ae67a757ce&=&format=webp&quality=lossless&width=715&height=715',
    'https://media.discordapp.net/attachments/1494992672656461975/1495445336364158987/6.png?ex=69e64580&is=69e4f400&hm=313bb0ebcada00a30e4a207c1e93f2dea43d63e879a310889b7dad4d3f0bdddf&=&format=webp&quality=lossless&width=715&height=715'  // After 7 hours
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
        flowerImg.src = 'https://media.discordapp.net/attachments/1494992672656461975/1495506095332917338/yellow_flower.png?ex=69e67e16&is=69e52c96&hm=6fdc5b35e9f09d887ba545a5956635b25242e22793470f4827ae1ae62cb4e94a&=&format=webp&quality=lossless&width=715&height=715'; 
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
