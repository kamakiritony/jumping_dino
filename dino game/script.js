const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const scoreText = document.getElementById("score");

let jumping = false;
let gameOver = false;
let score = 0;
let cactusX = 600;
let speed = 5;
let jumpY = 0;
let velocity = 0;

document.addEventListener("keydown", function (event) {
        if (event.code === "Space") {
            event.preventDefault();
            jump();
        }
    });

function jump() {
    if (!jumping && !gameOver) {
        jumping = true;
        velocity = 13;
    }
}

function restartGame() {
    score = 0;
    speed = 5;
    cactusX = 600;
    jumpY = 0;
    velocity = 0;
    jumping = false;
    gameOver = false;
    scoreText.textContent = "スコア: 0";
    dino.style.bottom = "0px";
    cactus.style.left = cactusX + "px";
}

function update() {
    if(!gameOver) {
        if(jumping) {
            jumpY += velocity;
            velocity -= 0.7;

            if (jumpY <= 0) {
                jumpY = 0;
                jumping = false;
            }
        }

        dino.style.bottom = jumpY + "px";

        cactusX -= speed;

        if (cactusX < -50) {
            cactusX = 600;
            score++;
            speed += 0.3;
            scoreText.textContent = "スコア: " + score;
        }

        cactus.style.left = cactusX + "px";

        if(
            cactusX < 90 &&
            cactusX > 30 &&
            jumpY < 40
        ) {
            gameOver = true;
        scoreText.textContent = "ゲームオーバー! スコア: " + score;
        }
    }

    requestAnimationFrame(update);
}

update();