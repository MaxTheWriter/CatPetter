// Café room drawn in code. Each "art pixel" is 3 screen pixels.
const ROOM_SCALE = 3;

function drawRoom() {
    const W = Math.ceil(window.innerWidth / ROOM_SCALE);
    const H = Math.ceil(window.innerHeight / ROOM_SCALE);
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const box = (colour, x, y, w, h) => { ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); };

    const wallH = Math.round(H * 0.3); // height of the back wall

       // --- Floor: red checkerboard ---
    const TILE = 8; // 8 art pixels = 24px on screen, about half the cat
    for (let y = wallH, row = 0; y < H; y += TILE, row++) {
        for (let x = 0, col = 0; x < W; x += TILE, col++) {
            box((row + col) % 2 ? '#99002f' : '#5e0b25', x, y, TILE, TILE);
        }
    }

    // --- Back wall ---
    box('#ead2ac', 0, 0, W, wallH);
    for (let x = 0; x < W; x += 12) box('#e0c59b', x, 0, 2, wallH); // stripes
    box('#5e3826', 0, 0, W, 6);                                     // ceiling beam
    box('#9a6444', 0, wallH - 22, W, 22);                           // wood panelling
    box('#5e3826', 0, wallH - 24, W, 3);
    for (let x = 6; x < W; x += 16) box('#7d4f35', x, wallH - 19, 2, 16);
    box('#4a2c1e', 0, wallH - 2, W, 3);                             // skirting

    // --- Windows and door, spaced to suit the screen width ---
    const slots = Math.max(3, Math.floor(W / 100));
    const doorSlot = slots - 2;
    const winH = Math.max(20, wallH - 46);

    for (let i = 0; i < slots; i++) {
        const cx = Math.round((i + 0.5) * W / slots);
        if (i === doorSlot) {
            const top = 14;
            box('#4a2c1e', cx - 17, top, 34, wallH - top);
            box('#a86f47', cx - 14, top + 3, 28, wallH - top - 3);
            box('#a9d8ea', cx - 9, top + 8, 18, 14);     // door window
            box('#ffd25a', cx + 8, top + 34, 3, 3);      // handle
        } else {
            const x = cx - 22, y = 14;
            box('#5e3826', x, y, 44, winH);              // frame
            box('#a9d8ea', x + 3, y + 3, 38, winH - 6);  // sky
            box('#d9f1f8', x + 7, y + 6, 10, 3);         // cloud
            box('#8fbf6b', x + 3, y + winH - 9, 38, 6);  // bushes
            box('#5e3826', cx - 1, y, 2, winH);          // crossbars
            box('#5e3826', x, y + Math.round(winH / 2), 44, 2);
            box('#c98f62', x - 3, y + winH, 50, 3);      // sill
        }
    }

    // --- Dark edges around the room ---
    box('#4a2c1e', 0, 0, 3, H);
    box('#4a2c1e', W - 3, 0, 3, H);
    box('#4a2c1e', 0, H - 3, W, 3);

    Object.assign(document.body.style, {
        backgroundImage: `url(${canvas.toDataURL()})`,
        backgroundSize: '100% 100%',
        backgroundAttachment: 'fixed',
        imageRendering: 'pixelated'
    });
}

drawRoom();
window.addEventListener('resize', drawRoom);
