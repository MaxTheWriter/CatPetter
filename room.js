// Café room drawn in code. Each "art pixel" is 3 screen pixels.
const ROOM_SCALE = 3;
const WALL_COLOUR = '#4f86c6'; // temporary blue

// Your window designs. f = frame, b = sky, c = cloud, . = see-through
const WINDOW_COLOURS = { f: '#6e3018', b: '#98d9ea', c: '#e3dfe3' };
const WINDOWS = [
    [
        '.....fffff.....',
        '...ffbbfbbff...',
        '..fbbbbfbbbbf..',
        '.fbbbbbfbbbbbf.',
        '.fbbbbbfbbbbbf.',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fffffffffffffff',
        'fbbbbbcfccbbbbf',
        'fbbbbccfcccbbbf',
        'fbbbcccfccccbbf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fffffffffffffff',
        'fbbbbbbfbbbbbbf',
        'fcbbbbbfbbbbbbf',
        'fcccbbbfbbbbbbf',
        'fccccbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fffffffffffffff',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbccf',
        'fbbbbbbfbbbcccf',
        'fbbbbbbfbcccccf',
        'fffffffffffffff',
    ],
    [
        '.....fffff.....',
        '...ffbbfbbff...',
        '..fbbbbfbbbbf..',
        '.fbbbbbfbbbbcf.',
        '.fbbbbbfbbcccf.',
        'fbbbbbbfbcccccf',
        'fbbbbbcfccccccf',
        'fffffffffffffff',
        'fbbbbbbfccccccf',
        'fbbbbbbfbbccccf',
        'fbbbbbbfbbbbbbf',
        'fbbbcccfbbbbbbf',
        'fbbccccfccbbbbf',
        'fffffffffffffff',
        'fbbbbccfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fffffffffffffff',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbccbbf',
        'fbbbbbbfccccccf',
        'fbbbbccfccccccf',
        'fbbccccfccccccf',
        'fffffffffffffff',
    ],
    [
        '.....fffff.....',
        '...ffbbfbbff...',
        '..fccbbfbbbbf..',
        '.fcccccfbbbbbf.',
        '.fcccccfbbbbbf.',
        'fccccccfcbbbbbf',
        'fccccccfccbbbbf',
        'fffffffffffffff',
        'fbbbcccfcbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fffffffffffffff',
        'fbbbbbbfbbbbbcf',
        'fbbbbbbfbbbbccf',
        'fbbbbbbfbbccccf',
        'fbbbbbbfbbbcccf',
        'fbbbbbbfbbbbbbf',
        'fffffffffffffff',
        'fbbbccbfbbbbbbf',
        'fbcccccfbbbbbbf',
        'fbbcccbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fffffffffffffff',
    ],
    [
        '.....fffff.....',
        '...ffbbfbbff...',
        '..fbbbbfbbbbf..',
        '.fccbbbfbbbbbf.',
        '.fccbbbfbbbbbf.',
        'fcccccbfbbbbbbf',
        'fccccccfbbbbbbf',
        'fffffffffffffff',
        'fccccccfbbbbbbf',
        'fccccbbfbbbbbbf',
        'fccbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fffffffffffffff',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbcccf',
        'fbbbbbbfbcccccf',
        'fbbbbbbfccccccf',
        'fbbbbbcfccccccf',
        'fffffffffffffff',
        'fbbbbbbfbbccccf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fbbbbbbfbbbbbbf',
        'fffffffffffffff',
    ],
];

function drawRoom() {
    const W = Math.ceil(window.innerWidth / ROOM_SCALE);
    const H = Math.ceil(window.innerHeight / ROOM_SCALE);
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const box = (colour, x, y, w, h) => { ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); };

    // Each window is 15 x 26 squares. "size" keeps those squares even.
    const boardGap = Math.round(W * 0.18); // empty space for the notice board
    const slot = (W - boardGap) / 5;
    const size = Math.max(1, Math.min(Math.round(H * 0.4 / 26), Math.floor((slot - 4) / 15)));
    const wallH = 26 * size; // windows reach from floor to ceiling

    // --- Floor: red checkerboard ---
    const TILE = 8;
    for (let y = wallH, row = 0; y < H; y += TILE, row++) {
        for (let x = 0, col = 0; x < W; x += TILE, col++) {
            box((row + col) % 2 ? '#99002f' : '#5e0b25', x, y, TILE, TILE);
        }
    }

    // --- Back wall ---
    box(WALL_COLOUR, 0, 0, W, wallH);

    // --- Four windows with the door in the middle ---
    [0, 1, 3, 4].forEach((place, n) => {
        const left = Math.round(boardGap + (place + 0.5) * slot - 7.5 * size);
        WINDOWS[n].forEach((row, y) => [...row].forEach((key, x) => {
            if (key !== '.') box(WINDOW_COLOURS[key], left + x * size, y * size, size, size);
        }));
    });

    const doorW = Math.floor(Math.min(slot - 10, wallH * 0.5));
    const doorH = Math.round(wallH * 0.75);
    const dx = Math.round(boardGap + 2.5 * slot - doorW / 2);
    const dy = wallH - doorH;
    box('#3a2218', dx, dy, doorW, doorH);
    box('#a86f47', dx + 3, dy + 3, doorW - 6, doorH - 3);
    box('#bfe6f2', dx + 7, dy + 8, doorW - 14, Math.round(doorH * 0.25));
    box('#ffd25a', dx + doorW - 9, dy + Math.round(doorH * 0.6), 3, 3);

    Object.assign(document.body.style, {
        backgroundImage: `url(${canvas.toDataURL()})`,
        backgroundSize: '100% 100%',
        backgroundAttachment: 'fixed',
        imageRendering: 'pixelated'
    });
}

drawRoom();
window.addEventListener('resize', drawRoom);
