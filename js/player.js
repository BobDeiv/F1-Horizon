const pilotElement = document.createElement ("img")

pilotElement.id ="player";
pilotElement.src = "img/car5.png";

pilotElement.style.position = "absolute";
pilotElement.style.width = "50px";
pilotElement.style.top = "690px"
pilotElement.style.left = "200px"


playBoard.appendChild(pilotElement);

function pilotMoviment(){

    if (playerDirection.up) {
        const currentTop = parseFloat(pilotElement.style.top || "0px");
        const newTop = currentTop - playerSpeed;

        pilotElement.style.top = `${newTop}px`;

        if (isOutOfBounds(playBoard, pilotElement)) {
            pilotElement.style.top = `${currentTop}px`;
        }

    } if (playerDirection.right) {
        const currentLeft = parseFloat(pilotElement.style.left || "0px");
        const newLeft = currentLeft + playerSpeed;

        pilotElement.style.left = `${newLeft}px`;

        pilotElement.style.transform = "rotate(+17deg)";

        if (isOutOfBounds(playBoard, pilotElement)) {
            pilotElement.style.left = `${currentLeft}px`;
        }

    } if (playerDirection.down) {
        const currentTop = parseFloat(pilotElement.style.top || "0px");
        const newTop = currentTop + playerSpeed;

        pilotElement.style.top = `${newTop}px`;

        if (isOutOfBounds(playBoard, pilotElement)) {
            pilotElement.style.top = `${currentTop}px`;
        }

    } if (playerDirection.left) {
        const currentLeft = parseFloat(pilotElement.style.left  || "0px");
        const newLeft = currentLeft - playerSpeed;

        pilotElement.style.left = `${newLeft}px`;

        pilotElement.style.transform = "rotate(-17deg)";

        if (isOutOfBounds(playBoard, pilotElement)) {
            pilotElement.style.left = `${currentLeft}px`;
        }
    };
}

function resetCarRotation() {
    pilotElement.style.transform = "rotate(0deg)";
}
