let myWolrd = document.getElementById("world");

let lvl_one_map = [

    // Floor
    { id: "floor", w: 1200, h: 1200, color: "#333", x: 0, y: 0, z: -120, rx: 0, ry: 90, rz: 0 },

    // 4 Outside Walls
    { id: "top wall", w: 1200, h: 150, color: "red", x: -600, y: 0, z: 0, rx: 0, ry: 0, rz: 0 },

    { id: "bottom wall", w: 1200, h: 150, color: "red", x: 600, y: 0, z: 0, rx: 0, ry: 0, rz: 0 },

    { id: "left wall", w: 1200, h: 150, color: "blue", x: 0, y: -600, z: 0, rx: 0, ry: 0, rz: 90 },

    { id: "right wall", w: 1200, h: 150, color: "blue", x: 0, y: 600, z: 0, rx: 0, ry: 0, rz: 90 },

    // Inside Walls
    { id: "wall1", w: 400, h: 120, color: "green", x: -100, y: -150, z: 0, rx: 0, ry: 0, rz: 0 },

    { id: "wall2", w: 300, h: 120, color: "yellow", x: 200, y: 200, z: 0, rx: 0, ry: 0, rz: 90 }

];

function drawSquares(map) {

    for (let i = 0; i < map.length; i++) {

        let myNewElement = document.createElement("div");

        myNewElement.id = map[i].id;
        myNewElement.classList.add("wall");

        myNewElement.style.position = "absolute";
        myNewElement.style.width = `${map[i].w}px`;
        myNewElement.style.height = `${map[i].h}px`;
        myNewElement.style.backgroundColor = map[i].color;

        myNewElement.style.transform =
        `translate3d(
            ${myWolrd.clientWidth / 2 - map[i].w / 2 + map[i].y}px,
            ${myWolrd.clientHeight / 2 - map[i].h / 2 - map[i].z}px,
            ${map[i].x}px
        )
        rotateX(${map[i].ry}deg)
        rotateY(${map[i].rz}deg)
        rotateZ(${map[i].rx}deg)`;

        myWolrd.appendChild(myNewElement);
    }
}

drawSquares(lvl_one_map);

let dispVector = { x: 0, y: 0, z: 0 };

let velX = 0;
let velY = 0;

document.addEventListener("keydown", (e) => {

    if (e.code == "KeyW") {
        velX = 20;
    }

    if (e.code == "KeyS") {
        velX = -20;
    }

    if (e.code == "KeyD") {
        velY = -20;
    }

    if (e.code == "KeyA") {
        velY = 20;
    }

});

document.addEventListener("keyup", () => {

    velX = 0;
    velY = 0;

});

function update() {

    myWolrd.style.transform =
    `translate3d(${dispVector.y}px, ${dispVector.z}px, ${dispVector.x}px)`;

    dispVector.x += velX;
    dispVector.y += velY;
}

let myGame = setInterval(update, 40);