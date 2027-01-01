// Pixel art drawn in code. '.' = see-through
const palette = {
    k: '#000000',
    p: '#ffa3af',
    d: '#6c686b',
    m: '#b4b4b4',
    l: '#e5e4e6',
    b: '#7399d1',
    n: '#454545',
};

const catClosed = [
    '..kk.......kk....',
    '..kpk.....kpk....',
    '..kpdkkkkkdpk....',
    '..kdmmdmdmmdk....',
    'kkkmmlmmmlmmkkk..',
    '.kdmkkmmmkkmdk...',
    'kkdmmmlklmmmdkk..',
    '.kddmlllllmddk...',
    'kddmmmlllmmmddk..',
    'kdmmlllllllmmdk..',
    'kdmmmlnlnlmmmdkk.',
    'kddmmmlnlmmmdkmmk',
    '.kddmmmnmmmdkmmmk',
    '..kkdllklldkmmmlk',
    '....kkk.kkkkmllk.',
    '............kkk..',
];

const catOpen = [
    '..kk.......kk....',
    '..kpk.....kpk....',
    '..kpdkkkkkdpk....',
    '..kdmmdmdmmdk....',
    'kkkmbbmmmbbmkkk..',
    '.kdmbkmmmkbmdk...',
    'kkdmmmlklmmmdkk..',
    '.kddmlllllmddk...',
    'kddmmmlllmmmddk..',
    'kdmmlllllllmmdk..',
    'kdmmmlnlnlmmmdkk.',
    'kddmmmlnlmmmdkmmk',
    '.kddmmmnmmmdkmmmk',
    '..kkdllklldkmmmlk',
    '....kkk.kkkkmllk.',
    '............kkk..',
];

function makeSprite(rows, scale = 12) {
    const c = document.createElement('canvas');
    c.width = rows[0].length * scale;
    c.height = rows.length * scale;
    const ctx = c.getContext('2d');
    rows.forEach((row, y) => [...row].forEach((key, x) => {
        if (key === '.') return;
        ctx.fillStyle = palette[key];
        ctx.fillRect(x * scale, y * scale, scale, scale);
    }));
    return c.toDataURL();
}

const catOpenSprite = makeSprite(catOpen);
const catClosedSprite = makeSprite(catClosed);

// Wooden floor: a 64x64 tile with four planks
function makeFloor() {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d');
    const box = (colour, x, y, w, h) => { ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); };

    ['#b9804a', '#ad7440', '#c08a52', '#a96f3d'].forEach((wood, i) => {
        const y = i * 16;
        box(wood, 0, y, 64, 16);
        box('#6e4526', 0, y + 15, 64, 1);
        box('#6e4526', (i * 23 + 10) % 64, y, 1, 15);
        box('#96602f', (i * 17 + 20) % 48, y + 5, 12, 1);
        box('#96602f', (i * 29 + 4) % 48, y + 10, 8, 1);
    });
    return c.toDataURL();
}

document.body.style.backgroundImage = `url(${makeFloor()})`;

const fishSprite = makeSprite([
    '.kkkkk.k.',
    'kbbbbbkbk',
    'kbkbbbbbk',
    'kbbbbbkbk',
    '.kkkkk.k.'
]);

// Use the new fish in the shop too
const shopFish = document.querySelector('img[src$="fishyfish.png"]');
if (shopFish) shopFish.src = fishSprite;
