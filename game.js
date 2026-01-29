// Load Player Image
const playerImg = new Image();
playerImg.src = "https://cdn-icons-png.flaticon.com/512/1165/1165187.png"; // Soccer Player Icon

// Load Ball Image
const ballImg = new Image();
ballImg.src = "https://cdn-icons-png.flaticon.com/512/33/33736.png"; // Soccer Ball Icon

// Load Enemy Image
const enemyImg = new Image();
enemyImg.src = "https://cdn-icons-png.flaticon.com/512/1165/1165230.png"; // Opposite Team Icon
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Set canvas to almost full screen
canvas.width = window.innerWidth - 20;
canvas.height = window.innerHeight - 100;

// Create the Ball object
let ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 8,
    speedX: 2,
    speedY: 2
};

// Create the Player object
let player = {
    x: 50,
    y: canvas.height / 2,
    width: 20,
    height: 20,
    color: "red"
};
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGoals();

    // 1. Draw Player Image
    ctx.drawImage(playerImg, player.x, player.y, player.width, player.height);

    // 2. Draw Enemy Image
    ctx.drawImage(enemyImg, enemy.x, enemy.y, enemy.width, enemy.height);

    // 3. Draw Ball Image (Rotated based on movement)
    ctx.drawImage(ballImg, ball.x - ball.radius, ball.y - ball.radius, ball.radius * 2, ball.radius * 2);

    // 4. Draw Score
    ctx.fillStyle = "white";
    ctx.font = "bold 20px Arial";
    ctx.fillText("Score: " + score, 20, 30);
}


    // 5.
function update() {
    // Move the ball
    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // Bounce ball off top and bottom
    if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
        ball.speedY = -ball.speedY;
    }

    // Bounce ball off left and right
    if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
        ball.speedX = -ball.speedX;
    }
}

// The Loop: Runs the game over and over
function gameLoop() {
    draw();
    update();
    requestAnimationFrame(gameLoop);
}

gameLoop(); // Starts the game!
// Track where the user is touching
let touchX = null;
let touchY = null;
let isTouching = false;
// When finger touches the screen
canvas.addEventListener("touchstart", (e) => {
    isTouching = true;
    movePlayer(e);
}, false);

// When finger moves while touching
canvas.addEventListener("touchmove", (e) => {
    e.preventDefault(); // Prevents the browser from scrolling
    movePlayer(e);
}, false);

// When finger lifts up
canvas.addEventListener("touchend", () => {
    isTouching = false;
}, false);

function movePlayer(e) {
    let touch = e.touches[0]; // Get the first finger touch
    let rect = canvas.getBoundingClientRect();
    
    // Calculate position relative to the canvas
    player.x = touch.clientX - rect.left - player.width / 2;
    player.y = touch.clientY - rect.top - player.height / 2;
}
function checkCollision() {
    // Check if player overlaps with ball
    if (player.x < ball.x + ball.radius &&
        player.x + player.width > ball.x - ball.radius &&
        player.y < ball.y + ball.radius &&
        player.y + player.height > ball.y - ball.radius) {
        
        // Simple Physics: Reverse the ball direction and boost speed
        ball.speedX = -ball.speedX * 1.2; 
        ball.speedY = (ball.y - (player.y + player.height / 2)) * 0.2;
        
        // Change player color briefly to show "impact"
        player.color = "yellow";
        setTimeout(() => { player.color = "red"; }, 100);
    }
}
function update() {
    // 1. Move the ball
    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // 2. Bounce ball off walls
    if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
        ball.speedY = -ball.speedY;
    }
    if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
        ball.speedX = -ball.speedX;
    }

    // 3. Check if player kicked the ball
    checkCollision();
    
    // 4. Friction (Optional: makes the ball slow down over time like real grass)
    ball.speedX *= 0.99;
    ball.speedY *= 0.99;
    
// Goal settings
const goalWidth = 10;
const goalHeight = 100;
const goalY = (canvas.height / 2) - (goalHeight / 2);

let score = 0;
function drawGoals() {
    ctx.fillStyle = "rgba(255, 255, 255, 0.3)"; // Semi-transparent white
    
    // Left Goal (Player's Goal)
    ctx.fillRect(0, goalY, goalWidth, goalHeight);
    
    // Right Goal (Target Goal)
    ctx.fillRect(canvas.width - goalWidth, goalY, goalWidth, goalHeight);
}

// Inside your main draw() function, call drawGoals():
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGoals(); // Added this
    // ... (rest of your drawing code for ball and player)
    // Draw the Score Text
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 20, 30);
}
function checkGoal() {
    // Check Right Goal (Where you score)
    if (ball.x + ball.radius > canvas.width - goalWidth && 
        ball.y > goalY && ball.y < goalY + goalHeight) {
        score++;
        resetBall();
        alert("GOAL!!!"); // Simple notification
    }
    // Check Left Goal (If ball goes in your own goal)
    if (ball.x - ball.radius < goalWidth && 
        ball.y > goalY && ball.y < goalY + goalHeight) {
        
        score = 0; // Reset score or handle penalty
        resetBall();
    }
}
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.speedX = 2; // Reset speed
    ball.speedY = 2;
}
function update() {
    ball.x += ball.speedX;
    ball.y += ball.speedY;
    
    // ... (bounce logic)
    
    checkCollision(); // Player hitting ball
    checkGoal();      // Ball hitting goal
    
    ball.speedX *= 0.98; // Drag/Friction
    ball.speedY *= 0.98;
}
let enemy = {
    x: canvas.width - 60, // Positioned near the right goal
    y: canvas.height / 2,
    width: 20,
    height: 50, // Slightly taller to be a better defender
    color: "black",
    speed: 1.5 // How fast the AI moves
};
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGoals();
    
    // Draw your Player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // NEW: Draw the AI Enemy
    ctx.fillStyle = enemy.color;
    ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);

    // Draw Ball
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Score
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 20, 30);
}
function updateAI() {
    // AI moves its Y position to match the ball's Y position
    let enemyCenter = enemy.y + enemy.height / 2;
    
    if (enemyCenter < ball.y - 10) {
        enemy.y += enemy.speed;
    } else if (enemyCenter > ball.y + 10) {
        enemy.y -= enemy.speed;
    }

    // Keep enemy inside the pitch
    if (enemy.y < 0) enemy.y = 0;
    if (enemy.y + enemy.height > canvas.height) enemy.y = canvas.height - enemy.height;
}
function checkEnemyCollision() {
    if (ball.x + ball.radius > enemy.x && 
        ball.x - ball.radius < enemy.x + enemy.width &&
        ball.y + ball.radius > enemy.y && 
        ball.y - ball.radius < enemy.y + enemy.height) {
        
        // Bounce the ball back toward your side
        ball.speedX = -Math.abs(ball.speedX); 
        enemy.color = "orange"; // Flash when it hits
        setTimeout(() => { enemy.color = "black"; }, 100);
    }
}
function update() {
    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // 1. Ball wall bounces
    if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) ball.speedY *= -1;
    if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) ball.speedX *= -1;

    // 2. Run all logic
    checkCollision();      // You kicking ball
    checkEnemyCollision(); // Enemy blocking ball
    checkGoal();           // Scoring points
    updateAI();            // AI movement
    
    // 3. Friction
    ball.speedX *= 0.99;
    ball.speedY *= 0.99;
}
ball.rotation += (ball.speedX + ball.speedY) * 0.1;
let isShooting = false;
let shotPower = 0;
const maxPower = 15;

// Button position and size
const btnSize = 70;
const btnX = canvas.width - 100;
const btnY = canvas.height - 100;
function drawButton() {
    ctx.globalAlpha = 0.5; // Make it see-through
    ctx.fillStyle = isShooting ? "red" : "white";
    ctx.beginPath();
    ctx.arc(btnX, btnY, btnSize / 2, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = "black";
    ctx.font = "bold 20px Arial";
    ctx.fillText("B", btnX - 7, btnY + 7); // "B" for Shoot/Kick
    ctx.globalAlpha = 1.0;
}

// Call drawButton() inside your main draw() function
canvas.addEventListener("touchstart", (e) => {
    let touch = e.touches[0];
    let rect = canvas.getBoundingClientRect();
    let x = touch.clientX - rect.left;
    let y = touch.clientY - rect.top;

    // Check if the touch is inside the button circle
    let dist = Math.sqrt((x - btnX)**2 + (y - btnY)**2);
    if (dist < btnSize / 2) {
        isShooting = true;
    } else {
        isTouching = true;
        movePlayer(e);
    }
}, false);

canvas.addEventListener("touchend", () => {
    if (isShooting) {
        performKick();
    }
    isShooting = false;
    isTouching = false;
    shotPower = 0;
}, false);
function performKick() {
    // Check distance between player and ball
    let dx = ball.x - player.x;
    let dy = ball.y - player.y;
    let distance = Math.sqrt(dx * dx + dy * dy);

    // If ball is within "kicking range" (e.g., 50 pixels)
    if (distance < 50) {
        // Calculate direction to the goal
        let angle = Math.atan2(ball.y - player.y, ball.x - player.x);
        
        // Apply power!
        ball.speedX = Math.cos(angle) * maxPower;
        ball.speedY = Math.sin(angle) * maxPower;
        
        // Visual feedback
        player.color = "yellow";
        setTimeout(() => player.color = "red", 200);
    }
}
let startTime = Date.now(); // When the match started
let gameMinutes = 0;
let isGameOver = false;

const REAL_MATCH_DURATION = 15 * 60 * 1000; // 15 minutes in milliseconds
const GAME_MATCH_DURATION = 90; // 90 minutes game time
function updateClock() {
    if (isGameOver) return;

    let elapsedRealTime = Date.now() - startTime;
    
    // Calculate progress (0.0 to 1.0)
    let progress = elapsedRealTime / REAL_MATCH_DURATION;

    // Convert progress to 90 game minutes
    gameMinutes = Math.floor(progress * GAME_MATCH_DURATION);

    // End Match Check
    if (gameMinutes >= 90) {
        gameMinutes = 90;
        isGameOver = true;
        endMatch();
    }
}
function drawHUD() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(canvas.width / 2 - 60, 10, 120, 40); // Dark background for clock

    ctx.fillStyle = "white";
    ctx.font = "bold 18px Monospace";
    
    // Format minutes to look like 45' or 90'
    let timeString = gameMinutes + "'";
    ctx.fillText(timeString, canvas.width / 2 - 15, 37);

    // Score Board
    ctx.font = "bold 20px Arial";
    ctx.fillText("HOME " + score + " - 0 AWAY", 20, 35);
}
function endMatch() {
    // Stop all movement
    ball.speedX = 0;
    ball.speedY = 0;
    
    // Wait 1 second then show result
    setTimeout(() => {
        alert("FULL TIME!\nFinal Score: " + score + " - 0");
        location.reload(); // Restarts the game
    }, 1000);
}
function gameLoop() {
    if (!isGameOver) {
        update();
        updateClock(); // Added this
    }
    draw();
    drawHUD(); // Added this
    requestAnimationFrame(gameLoop);
}
let isHalfTime = false;
let halfTimeShown = false; // To make sure it only triggers once
function updateClock() {
    if (isGameOver || isHalfTime) return;

    let elapsedRealTime = Date.now() - startTime;
    let progress = elapsedRealTime / REAL_MATCH_DURATION;
    gameMinutes = Math.floor(progress * GAME_MATCH_DURATION);

    // Trigger Half-Time at 45 minutes
    if (gameMinutes >= 45 && !halfTimeShown) {
        pauseForHalfTime();
    }

    if (gameMinutes >= 90) {
        gameMinutes = 90;
        isGameOver = true;
        endMatch();
    }
}
function pauseForHalfTime() {
    isHalfTime = true;
    halfTimeShown = true;
    
    // Stop ball movement
    ball.speedX = 0;
    ball.speedY = 0;
    
    // Position players back to kick-off spots
    player.x = 50;
    player.y = canvas.height / 2;
    enemy.y = canvas.height / 2;
}

function startSecondHalf() {
    isHalfTime = false;
    // Optional: Add a small boost to ball to start play
    ball.speedX = 2;
    ball.speedY = 2;
}
function drawHalfTimeMenu() {
    if (!isHalfTime) return;

    // Darken the background
    ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Box
    ctx.fillStyle = "white";
    ctx.fillRect(canvas.width / 2 - 100, canvas.height / 2 - 50, 200, 100);

    // Text
    ctx.fillStyle = "black";
    ctx.font = "bold 20px Arial";
    ctx.fillText("HALF TIME", canvas.width / 2 - 55, canvas.height / 2 - 10);
    
    ctx.font = "16px Arial";
    ctx.fillText("Tap to Start 2nd Half", canvas.width / 2 - 75, canvas.height / 2 + 25);
}
canvas.addEventListener("touchstart", (e) => {
    if (isHalfTime) {
        startSecondHalf();
        return; // Don't do anything else if we just resumed
    }
    
    // ... rest of your existing touch code (shooting/moving)
});
const goalSfx = new Audio("https://www.soundjay.com/misc/sounds/cheering-01.mp3");
const whistleSfx = new Audio("https://www.soundjay.com/transportation/sounds/train-whistle-01.mp3"); // Use a whistle-like sound
if (ball.x + ball.radius > canvas.width - goalWidth && ...) {
    score++;
    goalSfx.play(); // Play cheer!
    resetBall();
}
function drawMinimap() {
    const mapW = 150;
    const mapH = 80;
    const mapX = canvas.width - mapW - 10;
    const mapY = 10;

    // Draw Map Background
    ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    ctx.fillRect(mapX, mapY, mapW, mapH);
    ctx.strokeStyle = "white";
    ctx.strokeRect(mapX, mapY, mapW, mapH);

    // Scaling factor (how much smaller the map is than the game)
    const scaleX = mapW / canvas.width;
    const scaleY = mapH / canvas.height;

    // Draw Player Dot
    ctx.fillStyle = "cyan";
    ctx.fillRect(mapX + player.x * scaleX, mapY + player.y * scaleY, 4, 4);

    // Draw Enemy Dot
    ctx.fillStyle = "red";
    ctx.fillRect(mapX + enemy.x * scaleX, mapY + enemy.y * scaleY, 4, 4);

    // Draw Ball Dot
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(mapX + ball.x * scaleX, mapY + ball.y * scaleY, 2, 0, Math.PI*2);
    ctx.fill();
}
function startSecondHalf() {
    isHalfTime = false;
    whistleSfx.play();

    // Switch Sides Logic
    // Move Player to the Right side, Enemy to the Left
    let tempX = player.x;
    player.x = enemy.x;
    enemy.x = tempX;

    // Change target goal logic
    // We now swap the "Target Goal" for the checkGoal function
    sidesSwapped = true; 
}
function checkGoal() {
    let targetGoalX = sidesSwapped ? 0 : canvas.width - goalWidth;
    
    // If sides are swapped, check if ball hits X=0
    if (!sidesSwapped) {
        if (ball.x + ball.radius > canvas.width - goalWidth && ball.y > goalY && ball.y < goalY + goalHeight) {
            score++;
            goalSfx.play();
            resetBall();
        }
    } else {
        if (ball.x - ball.radius < goalWidth && ball.y > goalY && ball.y < goalY + goalHeight) {
            score++;
            goalSfx.play();
            resetBall();
        }
    }
}
let isMenu = true;
function drawTitleScreen() {
    // Dark Blue Overlay (US Soccer Colors)
    ctx.fillStyle = "#002868"; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Some White/Red Stripes for Style
    ctx.fillStyle = "#bf0a30";
    ctx.fillRect(0, canvas.height - 50, canvas.width, 50);

    // Game Title
    ctx.fillStyle = "white";
    ctx.font = "bold 40px Arial";
    ctx.textAlign = "center";
    ctx.fillText("UNITED STATES", canvas.width / 2, canvas.height / 2 - 40);
    ctx.fillText("SOCCER", canvas.width / 2, canvas.height / 2 + 10);

    // Pulse Effect for "Tap to Play"
    let pulse = Math.abs(Math.sin(Date.now() / 500));
    ctx.globalAlpha = pulse;
    ctx.font = "20px Arial";
    ctx.fillText("TAP SCREEN TO KICK OFF", canvas.width / 2, canvas.height / 2 + 80);
    ctx.globalAlpha = 1.0;
    
    ctx.textAlign = "start"; // Reset text align
}
canvas.addEventListener("touchstart", (e) => {
    if (isMenu) {
        isMenu = false;
        whistleSfx.play(); // Start the match with a whistle!
        startTime = Date.now(); // Reset the clock to 0:00
        return;
    }
    
    if (isHalfTime) {
        startSecondHalf();
        return;
    }

    // ... existing touch logic for moving and shooting
});
function gameLoop() {
    if (isMenu) {
        drawTitleScreen();
    } else {
        update();
        updateClock();
        draw();
        drawHUD();
        drawMinimap();
        
        if (isHalfTime) {
            drawHalfTimeMenu();
        }
    }
    requestAnimationFrame(gameLoop);
}
function drawInstructions() {
    const boxW = canvas.width * 0.8;
    const boxH = 140;
    const boxX = (canvas.width - boxW) / 2;
    const boxY = canvas.height - 160;

    // Semi-transparent black box
    ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 15);
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Instruction Text
    ctx.fillStyle = "white";
    ctx.textAlign = "left";
    ctx.font = "bold 16px Arial";
    ctx.fillText("CONTROLS:", boxX + 20, boxY + 30);
    
    ctx.font = "14px Arial";
    ctx.fillText("• DRAG left side to Move Player", boxX + 20, boxY + 60);
    ctx.fillText("• TAP 'B' Button to Shoot / Kick", boxX + 20, boxY + 85);
    ctx.fillText("• SCORE in the White Goal to win!", boxX + 20, boxY + 110);
}
function drawTitleScreen() {
    // ... (Your existing code for Blue background and US Soccer title) ...
    
    drawInstructions(); // Add this line at the bottom of the function
}
