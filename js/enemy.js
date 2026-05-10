// TODO: COLOCAR APENAS UM INTERVAL PARA COPLISÃO DE CARROS
// setInterval(() => {
// //     const hasCollision = externalCollision(player, car1);

// //     if (hasCollision) {
// //         alert("you player collided!!")
// //         player.style.top = "300px"
// //     }
// // }, 100)

// //GERANDO RUAS E  POSIÇÕES DOS CARROS

const street = [80, 160, 240, 320];

const carImages = [
   "../img/car.png",
    "../img/car2.png",
    "../img/car6.png",
    "../img/car7.png",
    "../img/car8.png"

];

function spawnCar() {
    const car = document.createElement("img");

    // imagem aleatória
    const randomCar = carImages[Math.floor(Math.random() * carImages.length)];
    car.src = randomCar;

    car.style.position = "absolute";
    car.style.width = "50px";
    car.style.height = "100px";

    // coluna aleatória (rua)
    const randomStreet = street[Math.floor(Math.random() * street.length)];

    // converter grid → posição real
    const posX = randomStreet;

    car.style.left = posX + "px";
    car.style.top = "-100px"; // começa fora da tela

    playBoard.appendChild(car);

    moveCar(car);
}

function moveCar(car) {
    let posY = -100;

    const speed = Math.random() * 3 + 6; // velocidade aleatória

    const rolling = setInterval(() => {
        posY += speed;
        car.style.top = posY + "px";

        // remove quando sair da tela
        if (posY > playBoard.offsetHeight) {
            clearInterval(rolling);
            car.remove();
            spawnCar(); // cria outro automaticamente

        if (car, street) {
            car <= street [80] 
            
        } else {
            
        }
        }
    }, 30);
}

for (let i = 0; i < 3; i++) {
    setTimeout(() => {
        spawnCar();
    }, i * 800); // pequeno delay entre eles
}
