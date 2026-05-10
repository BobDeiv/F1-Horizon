const playerSpeed = 10

const playBoard = document.getElementById("play-board")

const playerDirection = {
    up: false,
    right: false,
    down: false,
    left: false
};

document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowUp") {
        playerDirection.up = true;

    } else if (event.key === "ArrowRight") {
        playerDirection.right = true;

    } else if (event.key === "ArrowDown") {
        playerDirection.down = true;

    } else if (event.key === "ArrowLeft") {
        playerDirection.left = true;
    }

});

document.addEventListener("keyup", (event) => {

    if (event.key === "ArrowUp") {
        playerDirection.up = false;

    } else if (event.key === "ArrowRight") {
        playerDirection.right = false;
        resetCarRotation();

    } else if (event.key === "ArrowDown") {
        playerDirection.down = false;

    } else if (event.key === "ArrowLeft") {
        playerDirection.left = false;
        resetCarRotation();
    }

});

//COLISÕES MAPA

function externalCollision(elementA, elementB) {
    const elementAPosition = elementA.getBoundingClientRect();
    const elementBPosition = elementB.getBoundingClientRect();

    return !(
        elementAPosition.top > elementBPosition.bottom ||
        elementAPosition.right < elementBPosition.left ||
        elementAPosition.bottom < elementBPosition.top ||
        elementAPosition.left > elementBPosition.right
    )
}

function isOutOfBounds(elementA, elementB) {
    const elementAPosition = elementA.getBoundingClientRect();
    const elementBPosition = elementB.getBoundingClientRect();

    return !(
        elementAPosition.top <= elementBPosition.top &&
        elementAPosition.left <= elementBPosition.left &&
        elementAPosition.bottom >= elementBPosition.bottom &&
        elementAPosition.right >= elementBPosition.right
    )
}

//LOOP CENTRAL DO JOGO

setInterval(() => {
    pilotMoviment()
}, 50)    
