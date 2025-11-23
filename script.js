// Initialisation du jeu
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const startScreen = document.getElementById('startScreen');
const startButton = document.getElementById('startButton');
const gameElements = document.getElementById('gameElements');
let highScores = JSON.parse(localStorage.getItem('snakeHighScores')) || [0, 0, 0];
const scoreElements = [
    document.getElementById('score1'),
    document.getElementById('score2'),
    document.getElementById('score3')
];

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let score = 0;
let gameActive = false;
let snake = [
    {x: 10, y: 10}
];
let food = {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount)
};
let velocityX = 0;
let velocityY = 0;
let isPaused = false;

// Fonction pour dessiner le serpent
function drawSnake() {
    ctx.fillStyle = '#4CAF50';
    ctx.strokeStyle = '#2E7D32';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
        ctx.strokeRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });
}

// Fonction pour dessiner la nourriture
function drawFood() {
    ctx.fillStyle = '#FF5722';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

// Fonction pour mettre à jour le jeu
function update() {
    // Déplacer le serpent
    const head = {x: snake[0].x + velocityX, y: snake[0].y + velocityY};
    snake.unshift(head);
    
    // Vérifier si le serpent a mangé la nourriture
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreElement.textContent = score;
        food = {
            x: Math.floor(Math.random() * tileCount),
            y: Math.floor(Math.random() * tileCount)
        };
    } else {
        snake.pop();
    }
    
    // Vérifier les collisions avec les bords
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        gameOver();
    }
    
    // Vérifier les collisions avec le corps du serpent
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            gameOver();
        }
    }
}

// Fonction pour gérer la fin du jeu
function gameOver() {
    updateHighScores(score);
    alert('Game Over! Score: ' + score);
    resetGame();
    showStartScreen();
}

// Fonction pour mettre à jour les meilleurs scores
function updateHighScores(newScore) {
    highScores.push(newScore);
    highScores.sort((a, b) => b - a);
    highScores.splice(3);
    
    scoreElements.forEach((element, index) => {
        element.textContent = highScores[index] || 0;
    });
    
    // Sauvegarder dans le localStorage
    localStorage.setItem('snakeHighScores', JSON.stringify(highScores));
}

// Fonction pour afficher l'écran de démarrage
function showStartScreen() {
    startScreen.style.display = 'block';
    gameElements.classList.remove('visible');
    gameActive = false;
}

// Fonction pour cacher l'écran de démarrage
function hideStartScreen() {
    startScreen.style.display = 'none';
    gameElements.classList.add('visible');
    gameActive = true;
}

// Fonction pour réinitialiser le jeu
function resetGame() {
    score = 0;
    scoreElement.textContent = score;
    snake = [{x: 10, y: 10}];
    velocityX = 0;
    velocityY = 0;
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
    isPaused = false;
}

// Fonction pour dessiner le jeu
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawSnake();
    drawFood();
}

// Boucle de jeu
function gameLoop() {
    if (gameActive && !isPaused) {
        update();
        draw();
        setTimeout(gameLoop, 100);
    }
}

// Écouteurs d'événements pour les touches
document.addEventListener('keydown', (e) => {
    if (!gameActive) return;
    
    switch(e.key) {
        case 'ArrowUp':
            if (velocityY !== 1) {
                velocityX = 0;
                velocityY = -1;
            }
            break;
        case 'ArrowDown':
            if (velocityY !== -1) {
                velocityX = 0;
                velocityY = 1;
            }
            break;
        case 'ArrowLeft':
            if (velocityX !== 1) {
                velocityX = -1;
                velocityY = 0;
            }
            break;
        case 'ArrowRight':
            if (velocityX !== -1) {
                velocityX = 1;
                velocityY = 0;
            }
            break;
        case ' ':
            // Espace pour mettre en pause/reprendre le jeu
            if (isPaused) {
                gameLoop();
            }
            isPaused = !isPaused;
            break;
    }
});

// Écouteur pour le bouton de démarrage
startButton.addEventListener('click', () => {
    hideStartScreen();
    gameLoop();
});

// Charger les meilleurs scores au démarrage
scoreElements.forEach((element, index) => {
    element.textContent = highScores[index] || 0;
});

// Démarrer le jeu
showStartScreen();