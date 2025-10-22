const playBoard = document.querySelector(".play_board");
const scoreElement = document.querySelector(".Score");
const highBoard = document.querySelector(".high_board");


let foodX, foodY;
let snakeX = 5, snakeY = 10;
let snakeBody = [];
let velocityX = 0, velocityY = 0;
let gameOver = false;
let setIntervalId;
let score = 0;
let highScore = localStorage.getItem("high-score") || 0;

const updateHighScore = () => {
  highBoard.textContent = `High Score: ${highScore}`;
};

const changeFoodPosition = () => {
  foodX = Math.floor(Math.random() * 30) + 1;
  foodY = Math.floor(Math.random() * 30) + 1;
};

const handleGameOver = () => {
  clearInterval(setIntervalId);
  alert("Game Over! Press OK to restart.");
  location.reload();
};

const changeDirection = (e) => {
  if (e.key === "ArrowUp" && velocityY !== 1) {
    velocityX = 0;
    velocityY = -1;
  } else if (e.key === "ArrowDown" && velocityY !== -1) {
    velocityX = 0;
    velocityY = 1;
  } else if (e.key === "ArrowLeft" && velocityX !== 1) {
    velocityX = -1;
    velocityY = 0;
  } else if (e.key === "ArrowRight" && velocityX !== -1) {
    velocityX = 1;
    velocityY = 0;
  }
};

const initGame = () => {
  if (gameOver) return handleGameOver();

  snakeX += velocityX;
  snakeY += velocityY;


  if (snakeX <= 0 || snakeX > 30 || snakeY <= 0 || snakeY > 30) {
    gameOver = true;
    return handleGameOver();
  }

  if (snakeX === foodX && snakeY === foodY) {
    changeFoodPosition();
    snakeBody.push([foodX, foodY]);
    score++;
    highScore = score >= highScore ? score : highScore;
    localStorage.setItem("high-score", highScore);
    scoreElement.textContent = `Score: ${score}`;
    updateHighScore();

    if(score ++){
      let rendomred = Math.floor(Math.random() * 256) 
      let rendomblue = Math.floor(Math.random() * 256) 
      let rendomgreen = Math.floor(Math.random() * 256) 
      let color = `rgb(${rendomred} ,${rendomblue} ,${rendomgreen})`
      playBoard.style.backgroundColor = color
    }

  }


  for (let i = snakeBody.length - 1; i > 0; i--) {
    snakeBody[i] = [...snakeBody[i - 1]];
  }
  snakeBody[0] = [snakeX, snakeY];

  
  for (let i = 1; i < snakeBody.length; i++) {
    if (snakeBody[i][0] === snakeX && snakeBody[i][1] === snakeY) {
      gameOver = true;
    }
  }

  let htmlMarkup = `<div class="food" style="grid-area: ${foodY} / ${foodX}"></div>`;

  for (let i = 0; i < snakeBody.length; i++) {
    htmlMarkup += `<div class="snake" style="grid-area: ${snakeBody[i][1]} / ${snakeBody[i][0]}"></div>`;
  }

  playBoard.innerHTML = htmlMarkup;
};

changeFoodPosition();
updateHighScore();
setIntervalId = setInterval(initGame, 150);
document.addEventListener("keydown", changeDirection);
