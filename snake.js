    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    const box = 20;
    const canvasSize = 400;

    let snake;
    let food;
    let direction;
    let score;
    let game;

    
    function init() {
      snake = [
        { x: 9 * box, y: 10 * box }
      ];

      food = {
        x: Math.floor(Math.random() * 19) * box,
        y: Math.floor(Math.random() * 19) * box
      };

      direction = null;
      score = 0;

      document.getElementById("score").innerText = "Score: 0";
    }

   
    function drawSnake() {
      for(let i = 0; i < snake.length; i++) {

        ctx.fillStyle = i === 0 ? "#22c55e" : "#86efac";

        ctx.fillRect(snake[i].x, snake[i].y, box, box);

        ctx.strokeStyle = "#111827";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
      }
    }

   
    function drawFood() {
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(food.x, food.y, box, box);
    }

    
    function draw() {

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drawSnake();
      drawFood();

      let snakeX = snake[0].x;
      let snakeY = snake[0].y;

      
      if(direction === "LEFT") snakeX -= box;
      if(direction === "UP") snakeY -= box;
      if(direction === "RIGHT") snakeX += box;
      if(direction === "DOWN") snakeY += box;

      if(snakeX === food.x && snakeY === food.y) {

        score++;
        document.getElementById("score").innerText = "Score: " + score;

        food = {
          x: Math.floor(Math.random() * 19) * box,
          y: Math.floor(Math.random() * 19) * box
        };

      } else {
        snake.pop();
      }

      const newHead = {
        x: snakeX,
        y: snakeY
      };

      
      if(
        snakeX < 0 ||
        snakeY < 0 ||
        snakeX >= canvasSize ||
        snakeY >= canvasSize ||
        collision(newHead, snake)
      ) {
        clearInterval(game);
        alert("Game Over! Your Score: " + score);
      }

      snake.unshift(newHead);
    }

    function collision(head, array) {
      for(let i = 0; i < array.length; i++) {
        if(head.x === array[i].x && head.y === array[i].y) {
          return true;
        }
      }
      return false;
    }

    
    document.addEventListener("keydown", directionControl);

    function directionControl(event) {

      if(event.key === "ArrowLeft" && direction !== "RIGHT") {
        direction = "LEFT";
      }

      else if(event.key === "ArrowUp" && direction !== "DOWN") {
        direction = "UP";
      }

      else if(event.key === "ArrowRight" && direction !== "LEFT") {
        direction = "RIGHT";
      }

      else if(event.key === "ArrowDown" && direction !== "UP") {
        direction = "DOWN";
      }
    }

    
    function startGame() {
      clearInterval(game);
      init();
      game = setInterval(draw, 250);
    }

    
    function restartGame() {
      startGame();
    }

    
    init();