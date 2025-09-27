// Main game class

class NairobiDriveGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.road = new Road(this.canvas);
        this.player = new Player(this.canvas, this.road);
        this.obstacleManager = new ObstacleManager(this.canvas, this.road);
        
        this.gameActive = false;
        this.gamePaused = false;
        this.score = 0;
        this.highScore = localStorage.getItem('nairobiDriveHighScore') || 0;
        this.gameTime = 0;
        
        this.keys = {};
        
        this.initializeEventListeners();
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    initializeEventListeners() {
        // Keyboard events
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
            
            // Pause game with ESC key
            if (e.key === 'Escape' && this.gameActive) {
                this.togglePause();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
        
        // Button events
        document.getElementById('startBtn').addEventListener('click', () => this.startGame());
        document.getElementById('restartBtn').addEventListener('click', () => this.restartGame());
        
        // Touch events for mobile
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            this.handleTouch(touch.clientX);
        });
        
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            this.handleTouch(touch.clientX);
        });
    }
    
    handleTouch(touchX) {
        if (!this.gameActive || this.gamePaused) return;
        
        const canvasRect = this.canvas.getBoundingClientRect();
        const relativeX = touchX - canvasRect.left;
        const canvasCenter = this.canvas.width / 2;
        
        if (relativeX < canvasCenter) {
            this.player.moveLeft();
        } else {
            this.player.moveRight();
        }
    }
    
    resizeCanvas() {
        const container = this.canvas.parentElement;
        const containerWidth = container.clientWidth;
        const containerHeight = container.clientHeight;
        
        // Maintain aspect ratio
        const aspectRatio = this.canvas.width / this.canvas.height;
        let newWidth = containerWidth;
        let newHeight = containerWidth / aspectRatio;
        
        if (newHeight > containerHeight) {
            newHeight = containerHeight;
            newWidth = containerHeight * aspectRatio;
        }
        
        this.canvas.style.width = newWidth + 'px';
        this.canvas.style.height = newHeight + 'px';
    }
    
    startGame() {
        this.gameActive = true;
        this.gamePaused = false;
        this.score = 0;
        this.gameTime = 0;
        
        document.getElementById('startScreen').classList.add('hidden');
        document.getElementById('gameOverScreen').classList.remove('visible');
        document.getElementById('pauseScreen').classList.remove('visible');
        
        this.player.reset();
        this.obstacleManager.reset();
        this.road.speed = 5;
        
        Utils.playSound('engineSound', 0.3);
        
        this.updateUI();
        this.gameLoop();
    }
    
    restartGame() {
        this.startGame();
    }
    
    togglePause() {
        this.gamePaused = !this.gamePaused;
        
        const pauseScreen = document.getElementById('pauseScreen');
        if (this.gamePaused) {
            pauseScreen.classList.add('visible');
            Utils.stopSound('engineSound');
        } else {
            pauseScreen.classList.remove('visible');
            Utils.playSound('engineSound', 0.3);
            this.gameLoop();
        }
    }
    
    endGame() {
        this.gameActive = false;
        
        // Update high score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('nairobiDriveHighScore', this.highScore);
        }
        
        // Show game over screen
        document.getElementById('finalScore').textContent = Utils.formatScore(this.score);
        
        // Fun game over messages based on score
        const messages = [
            "Hongera! You navigated Nairobi like a pro!",
            "Good effort! Nairobi roads are tricky.",
            "Practice makes perfect! Try again.",
            "Watch out for those matatus!",
            "You're getting the hang of it!"
        ];
        
        const messageIndex = Math.min(Math.floor(this.score / 500), messages.length - 1);
        document.getElementById('gameOverMessage').textContent = messages[messageIndex];
        
        document.getElementById('gameOverScreen').classList.add('visible');
        
        Utils.stopSound('engineSound');
        Utils.playSound('hornSound', 0.5);
    }
    
    updateUI() {
        document.getElementById('score').textContent = Utils.formatScore(this.score);
        document.getElementById('lives').textContent = this.player.lives;
    }
    
    gameLoop() {
        if (!this.gameActive || this.gamePaused) return;
        
        this.update();
        this.render();
        
        requestAnimationFrame(() => this.gameLoop());
    }
    
    update() {
        // Handle player input
        if (this.keys['ArrowLeft']) {
            this.player.moveLeft();
        }
        if (this.keys['ArrowRight']) {
            this.player.moveRight();
        }
        
        // Update game objects
        this.road.update();
        this.player.update();
        this.obstacleManager.update();
        
        // Check for collisions
        const collidedObstacle = this.obstacleManager.checkCollisions(this.player.getBounds());
        if (collidedObstacle) {
            const gameOver = this.player.takeDamage();
            this.obstacleManager.removeObstacle(collidedObstacle);
            
            if (gameOver) {
                this.endGame();
                return;
            }
        }
        
        // Update score based on time and speed
        this.gameTime += 1/60; // Assuming 60fps
        this.score += Math.floor(this.road.getSpeed());
        
        // Add bonus for high speeds
        if (this.road.getSpeed() > 10) {
            this.score += 2;
        }
        
        this.updateUI();
    }
    
    render() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw game objects
        this.road.draw();
        this.obstacleManager.draw();
        this.player.draw();
        
        // Draw HUD elements
        this.drawHUD();
    }
    
    drawHUD() {
        const ctx = this.ctx;
        
        // Draw speedometer
        const speed = Math.floor(this.road.getSpeed() * 10);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(20, this.canvas.height - 80, 120, 60);
        ctx.fillStyle = '#f1c40f';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(`SPEED: ${speed} km/h`, 40, this.canvas.height - 55);
        
        // Draw high score
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(this.canvas.width - 140, 20, 120, 30);
        ctx.fillStyle = '#f1c40f';
        ctx.font = 'bold 14px Arial';
        ctx.fillText(`HIGH: ${Utils.formatScore(this.highScore)}`, this.canvas.width - 130, 40);
    }
}

// Initialize the game when the page loads
window.addEventListener('load', () => {
    const game = new NairobiDriveGame();
    
    // Preload images
    Utils.preloadImages([
        'assets/images/nairobi-skyline.png',
        'assets/images/matatu.png',
        'assets/images/car.png',
        'assets/images/tree.png'
    ]);
});