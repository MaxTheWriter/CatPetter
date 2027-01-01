// Café room built from 16x16 tiles. Each art pixel is 3 screen pixels.
const ROOM_SCALE = 3;
const T = 16;
const TILE_NAMES = ['floor_tile_blue', 'wall_crown', 'wall_plain', 'wall_wainscot_top',
    'wall_base', 'wall_side_l', 'wall_corner_br', 'window_2x2', 'curtain_r',
    'door_1x2', 'wall_clock'];

const tiles = {};
const room = document.createElement('canvas');
room.style.cssText = 'position:fixed; left:0; top:0; z-index:-1; image-rendering:pixelated;';
document.body.prepend(room);

function drawRoom() {
    const W = Math.ceil(window.innerWidth / ROOM_SCALE);
    const H = Math.ceil(window.innerHeight / ROOM_SCALE);
    room.width = W;
    room.height = H;
    room.style.width = `${W * ROOM_SCALE}px`;
    room.style.height = `${H * ROOM_SCALE}px`;
    const ctx = room.getContext('2d');

    const draw = (name, x, y, flip = false) => {
        const img = tiles[name];
        if (!img.naturalWidth) return; // skip a missing image
        ctx.save();
        ctx.translate(Math.round(x) + (flip ? img.width : 0), Math.round(y));
        if (flip) ctx.scale(-1, 1);
        ctx.drawImage(img, 0, 0);
        ctx.restore();
    };
    const fill = (name, top, bottom) => {
        for (let y = top; y < bottom; y += T) {
            for (let x = 0; x < W; x += T) draw(name, x, y);
        }
    };

    // Wall, one row of tiles at a time, then the floor
    const rows = ['wall_crown', 'wall_plain', 'wall_plain', 'wall_wainscot_top', 'wall_base'];
    const wallH = rows.length * T;
    fill('floor_tile_blue', wallH, H);
    rows.forEach((name, i) => fill(name, i * T, (i + 1) * T));

    // Notice board gap, then two windows, the door and two windows
    const boardGap = Math.round(W * 0.18);
    const slot = (W - boardGap) / 5;
    [0, 1, 3, 4].forEach((place) => {
        const x = boardGap + (place + 0.5) * slot - T;
        draw('window_2x2', x, 19);
        draw('curtain_r', x, 19, true);
        draw('curtain_r', x + 16, 19);
    });
    const middle = boardGap + 2.5 * slot - T / 2;
   const door = tiles.door_1x2;
if (door.naturalWidth) {
    ctx.drawImage(door, middle - T / 2, wallH - 4 * T, 2 * T, 4 * T);
}

    // Side and bottom edges of the room
    for (let y = 0; y < H - T; y += T) {
        draw('wall_side_l', 0, y);
        draw('wall_side_l', W - T, y, true);
    }
    const edge = tiles.wall_corner_br;
    if (edge.naturalWidth) {
        for (let x = T; x < W - T; x++) ctx.drawImage(edge, 0, 0, 1, T, x, H - T, 1, T);
    }
    draw('wall_corner_br', W - T, H - T);
    draw('wall_corner_br', 0, H - T, true);
}

// Wait for every tile to load before drawing
Promise.all(TILE_NAMES.map((name) => new Promise((done) => {
    const img = new Image();
    img.onload = img.onerror = done;
    img.src = `images/tiles/${name}.png`;
    tiles[name] = img;
}))).then(() => {
    drawRoom();
    window.addEventListener('resize', drawRoom);
});
