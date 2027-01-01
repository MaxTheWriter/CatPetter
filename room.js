// Café room drawn in code. Each "art pixel" is 3 screen pixels.
const ROOM_SCALE = 3;
const WALL_COLOUR = '#4f86c6'; // temporary blue

function drawRoom() {
    const W = Math.ceil(window.innerWidth / ROOM_SCALE);
    const H = Math.ceil(window.innerHeight / ROOM_SCALE);
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const box = (colour, x, y, w, h) => { ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); };

    const wallH = Math.round(H * 0.4); // height of the back wall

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
    const slot = W / 5;
    const winW = Math.floor(Math.min(slot - 6, wallH * 0.8));
    [0, 1, 3, 4].forEach((i) => {
        drawWindow(box, Math.round((i + 0.5) * slot - winW / 2), 0, winW, wallH);
    });

    const doorW = Math.floor(Math.min(slot - 10, wallH * 0.5));
    const doorH = Math.round(wallH * 0.75);
    const dx = Math.round(W / 2 - doorW / 2);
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

// An arched window with fan-shaped panes, painted one art pixel at a time
function drawWindow(box, left, top, w, h) {
    const FRAME = '#33231f';
    const mid = (w - 1) / 2;
    const radius = w / 2;

    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const fromMid = x - mid;
            const fromSpring = y - radius;              // 0 where the arch starts
            const dist = Math.hypot(fromMid, fromSpring);
            const inArch = fromSpring < 0;
            if (inArch && dist > radius) continue;      // outside the window

            // Scenery: sky, clouds, two hills and a path
            let colour = y < h * 0.45 ? '#9fd3f5' : '#c4e6fa';
            const cloud = Math.hypot((x - w * 0.3) / 2, y - h * 0.34);
            if (cloud < w * 0.07) colour = '#ffffff';
            if (y > h * 0.66 + Math.sin((x + left) / 7) * 3) colour = '#86b86a';
            if (y > h * 0.80 + Math.cos((x + left) / 9) * 3) colour = '#5f9655';
            if (y > h * 0.80 && Math.abs(fromMid) < (y - h * 0.80) * 0.5) colour = '#d9bd8c';

            // Frame: outline, sunburst in the arch, straight bars below
            const edge = x < 3 || x >= w - 3 || y >= h - 3 || (inArch && dist > radius - 3);
            const angle = Math.atan2(-fromSpring, fromMid);
            const nearestSpoke = Math.round(angle / (Math.PI / 4)) * (Math.PI / 4);
            const spoke = inArch && Math.abs(angle - nearestSpoke) * dist < 1;
            const ring = inArch && Math.abs(dist - radius * 0.45) < 1;
            const bar = !inArch && (Math.abs(fromMid) < 1 ||
                fromSpring < 2 || Math.abs(y - (radius + h) / 2) < 1);
            if (edge || spoke || ring || bar) colour = FRAME;

            box(colour, left + x, top + y, 1, 1);
        }
    }
}

drawRoom();
window.addEventListener('resize', drawRoom);
