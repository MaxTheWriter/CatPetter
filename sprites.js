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



// --- Items ---
Object.assign(palette, {
    A: '#709ad1',
    C: '#a8e71d',
    D: '#9d5a3c',
    E: '#f5e49c',
    F: '#fff9bd',
    G: '#ed1c24',
});

const fishSprite = makeSprite([
    '.kkkkk.k.',
    'kAAAAAkAk',
    'kAkAAAAAk',
    'kAAAAAkAk',
    '.kkkkk.k.',
]);

const catnipSprite = makeSprite([
    '.......kk.',
    '.kk...kCCk',
    'kCCk.kCCCk',
    'kCCCkkCCk.',
    '.kCCkDkk..',
    '..kkDk....',
    '..kDk.....',
    '...k......',
]);

const stringSprite = makeSprite([
    '.kkkkk.....',
    'kEFEFEk....',
    'kEFEFEk....',
    'kEFEFEk....',
    'kEFEFEkk...',
    'kEFEFEkEk..',
    '.kkkkk.kEk.',
    '.......kEk.',
    '........kEk',
    '.........k.',
]);

const heartSprite = makeSprite([
    '.kk.kk.',
    'kGGkGGk',
    'kGGGGGk',
    '.kGGGk.',
    '..kGk..',
    '...k...',
]);

// Swap the pictures already on the page
const swap = (selector, src) => document.querySelectorAll(selector).forEach((img) => { img.src = src; });
swap('img[src$="heart.png"]', heartSprite);
swap('img[src$="fishyfish.png"]', fishSprite);
swap('img[src$="yellow_flower.png"]', stringSprite);
swap('#catnip-icon', catnipSprite);
