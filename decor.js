// Furniture for sale: [name, image, price in hearts]
const FURNITURE = [
    ['Armchair', 'images/tiles/armchair.png', 2000],
    ['Armchair Plum', 'images/armchair_plum.png', 2000],
    ['Armchair Teal', 'images/tiles/armchair_teal.png', 2000],
    ['Book Stack', 'images/tiles/book_stack.png', 2000],
    ['Bread Basket', 'images/tiles/bread_basket.png', 2000],
    ['Cactus', 'images/tiles/cactus.png', 2000],
    ['Cake Display', 'images/tiles/cake_display.png', 2000],
    ['Cash Register', 'images/tiles/cash_register.png', 2000],
    ['Chair Back', 'images/tiles/chair_back.png', 2000],
    ['Chair Back Blue', 'images/tiles/chair_back_blue.png', 2000],
    ['Chair Back Mustard', 'images/tiles/chair_back_mustard.png', 2000],
    ['Chair Back Red', 'images/tiles/chair_back_red.png', 2000],
    ['Chair Front', 'images/chair_front.png', 2000],
    ['Chair Front Blue', 'images/tiles/chair_front_blue.png', 2000],
    ['Chair Front Mustard', 'images/tiles/chair_front_mustard.png', 2000],
    ['Chair Front Red', 'images/tiles/chair_front_red.png', 2000],
    ['Chair Side Left', 'images/tiles/chair_side_l.png', 2000],
    ['Chair Side Left Blue', 'images/tiles/chair_side_l_blue.png', 2000],
    ['Chair Side Left Middleustard', 'images/tiles/chair_side_l_mustard.png', 2000],
    ['Chair Side Left Righted', 'images/chair_side_l_red.png', 2000],
    ['Chair Side Right', 'images/tiles/chair_side_r.png', 2000],
    ['Chair Side Right Blue', 'images/chair_side_r_blue.png', 2000],
    ['Chair Side Right Middleustard', 'images/chair_side_r_mustard.png', 2000],
    ['Chair Side Right Righted', 'images/tiles/chair_side_r_red.png', 2000],
    ['Coffee Cup', 'images/tiles/coffee_cup.png', 2000],
    ['Counter Corner Right', 'images/tiles/counter_corner_r.png', 2000],
    ['Counter Left', 'images/tiles/counter_l.png', 2000],
    ['Counter Middle', 'images/tiles/counter_m.png', 2000],
    ['Counter Right', 'images/tiles/counter_r.png', 2000],
    ['Crate', 'images/crate.png', 2000],
    ['Door Mat', 'images/tiles/door_mat.png', 2000],
    ['Espresso Machine', 'images/espresso_machine.png', 2000],
    ['Kettle', 'images/tiles/kettle.png', 2000],
    ['Lamp Floor', 'images/lamp_floor.png', 2000],
    ['Lamp Pendant', 'images/tiles/lamp_pendant.png', 2000],
    ['Menu Stand', 'images/tiles/menu_stand.png', 2000],
    ['Mug', 'images/tiles/mug.png', 2000],
    ['Open Book', 'images/tiles/open_book.png', 2000],
    ['Picture Frame A', 'images/tiles/picture_frame_a.png', 2000],
    ['Picture Frame B', 'images/tiles/picture_frame_b.png', 2000],
    ['Plant Floor', 'images/tiles/plant_floor.png', 2000],
    ['Plant Hanging', 'images/plant_hanging.png', 2000],
    ['Plate Pastry', 'images/plate_pastry.png', 2000],
    ['Sconce', 'images/sconce.png', 2000],
    ['Sink Unit', 'images/sink_unit.png', 2000],
    ['Spinner Rack', 'images/tiles/spinner_rack.png', 2000],
    ['Stool', 'images/stool.png', 2000],
    ['Table Low', 'images/tiles/table_low_1x1.png', 2000],
    ['Table Round', 'images/table_round.png', 2000],
    ['Table Square', 'images/table_square.png', 2000],
    ['Teapot', 'images/tiles/teapot.png', 2000],
    ['Tip Jar', 'images/tip_jar.png', 2000],
    ['Trash Bin', 'images/tiles/trash_bin.png', 2000],
    ['Wall Clock', 'images/tiles/wall_clock.png', 2000],
    ['Bookshelf Tall', 'images/tiles/bookshelf_tall_1x2.png', 5000],
    ['Counter Back', 'images/tiles/counter_back_2x1.png', 5000],
    ['Fridge', 'images/tiles/fridge_1x2.png', 5000],
    ['Ladder Wall', 'images/tiles/ladder_wall_1x2.png', 5000],
    ['Menu Board', 'images/menu_board_1x2.png', 5000],
    ['Neon Open', 'images/tiles/neon_open_2x1.png', 5000],
    ['Sofa', 'images/sofa_2x1.png', 5000],
    ['Sofa Plum', 'images/tiles/sofa_2x1_plum.png', 5000],
    ['Sofa Teal', 'images/sofa_2x1_teal.png', 5000],
    ['Stove', 'images/tiles/stove_2x1.png', 5000],
    ['Table Rect', 'images/tiles/table_rect_2x1.png', 5000],
    ['Wall Shelf', 'images/wall_shelf_2x1.png', 5000],
    ['Awning', 'images/tiles/awning_3x1.png', 10000],
    ['Bookshelf A', 'images/tiles/bookshelf_2x2_a.png', 10000],
    ['Bookshelf B', 'images/tiles/bookshelf_2x2_b.png', 10000],
    ['Bookshelf C', 'images/tiles/bookshelf_2x2_c.png', 10000],
    ['Sofa', 'images/sofa_3x1.png', 10000],
    ['Sofa Plum', 'images/sofa_3x1_plum.png', 10000],
    ['Sofa Teal', 'images/tiles/sofa_3x1_teal.png', 10000],
    ['Table Round', 'images/tiles/table_round_2x2.png', 10000],
];

// --- Buttons and menu ---
document.body.insertAdjacentHTML('beforeend', `
    <div id="decor-bar">
        <button id="decor-btn" aria-expanded="false">Decor shop</button>
        <button id="edit-btn" aria-pressed="false">Move furniture</button>
    </div>
    <div id="decor-panel" hidden></div>`);

const decorPanel = $('decor-panel');
const decorButtons = [];

FURNITURE.forEach(([name, src, price]) => {
    const button = document.createElement('button');
    button.innerHTML = `<img src="${src}" alt=""><span>${name}</span><small>${price / 1000}k</small>`;
    button.addEventListener('click', () => {
        if (hearts < price) return;
        hearts -= price;
        placeFurniture(name, src);
        updateUI();
    });
    decorPanel.appendChild(button);
    decorButtons.push({ button, price });
});

function placeFurniture(name, src) {
    const item = document.createElement('img');
    item.alt = name;
    item.className = src.includes('rug') || src.includes('mat') ? 'furniture rug' : 'furniture';
    item.onload = () => {
        item.style.width = `${item.naturalWidth * 3}px`; // same pixel size as the room
        // Appears near the middle of the floor, slightly offset each time
        moveTo(item, window.innerWidth * (0.35 + Math.random() * 0.3),
            window.innerHeight * (0.55 + Math.random() * 0.2));
    };
    item.src = src;
    document.body.appendChild(item);
    makeDraggable(item);
}

// Grey out furniture you can't afford (called by updateUI)
function refreshDecor() {
    decorButtons.forEach(({ button, price }) => { button.disabled = hearts < price; });
}

$('decor-btn').addEventListener('click', () => {
    decorPanel.hidden = !decorPanel.hidden;
    $('decor-btn').setAttribute('aria-expanded', String(!decorPanel.hidden));
});

$('edit-btn').addEventListener('click', () => {
    editMode = !editMode;
    document.body.classList.toggle('editing', editMode);
    $('edit-btn').textContent = editMode ? 'Done moving' : 'Move furniture';
    $('edit-btn').setAttribute('aria-pressed', String(editMode));
});

refreshDecor();
