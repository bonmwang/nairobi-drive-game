// Obstacle management class

class ObstacleManager {
    constructor(canvas, road) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.road = road;
        this.obstacles = [];
        this.lastObstacleTime = 0;
        this.obstacleInterval = 2000; // milliseconds
        this.obstacleTypes = [
            { name: 'matatu', width: 60, height: 100, color: '#e74c3c', score: 20 },
            { name: 'pothole', width: 50, height: 50, color: '#8B4513', score: 15 },
            { name: 'car', width: 50, height: 80, color: '#3498db', score: 10 },
            { name: 'bicycle', width: 30, height: 60, color: '#2ecc71', score: 5 }
        ];
    }
    
    update() {
        // Generate new obstacles
        const currentTime = Date.now();
        if (currentTime - this.lastObstacleTime > this.obstacleInterval) {
            this.createObstacle();
            this.lastObstacleTime = currentTime;
            
            // Gradually decrease interval to increase difficulty
            if (this.obstacleInterval > 1000) {
                this.obstacleInterval -= 10;
            }
        }
        
        // Update existing obstacles
        for (let i = this.obstacles.length - 1; i >= 0; i--) {
            const obstacle = this.obstacles[i];
            obstacle.y += this.road.getSpeed();
            
            // Remove obstacles that are off screen
            if (obstacle.y > this.canvas.height) {
                this.obstacles.splice(i, 1);
                continue;
            }
        }
    }
    
    createObstacle() {
        const type = this.obstacleTypes[Math.floor(Math.random() * this.obstacleTypes.length)];
        const minX = this.road.getLeftBoundary();
        const maxX = this.road.getRightBoundary() - type.width;
        const x = minX + Math.random() * (maxX - minX);
        
        this.obstacles.push({
            type: type.name,
            x: x,
            y: -type.height,
            width: type.width,
            height: type.height,
            color: type.color,
            scoreValue: type.score
        });
    }
    
    draw() {
        const ctx = this.ctx;
        
        for (let obstacle of this.obstacles) {
            ctx.fillStyle = obstacle.color;
            
            switch (obstacle.type) {
                case 'matatu':
                    // Draw matatu (Kenyan minibus)
                    ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
                    ctx.fillStyle = '#f1c40f';
                    ctx.fillRect(obstacle.x + 5, obstacle.y + 10, obstacle.width - 10, 15);
                    ctx.fillStyle = '#2c3e50';
                    // Windows
                    ctx.fillRect(obstacle.x + 10, obstacle.y + 30, 15, 20);
                    ctx.fillRect(obstacle.x + obstacle.width - 25, obstacle.y + 30, 15, 20);
                    break;
                    
                case 'pothole':
                    // Draw pothole
                    ctx.beginPath();
                    ctx.arc(obstacle.x + obstacle.width/2, obstacle.y + obstacle.height/2, obstacle.width/2, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#5D4037';
                    ctx.beginPath();
                    ctx.arc(obstacle.x + obstacle.width/2, obstacle.y + obstacle.height/2, obstacle.width/3, 0, Math.PI * 2);
                    ctx.fill();
                    break;
                    
                case 'car':
                    // Draw regular car
                    ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
                    ctx.fillStyle = '#ecf0f1';
                    // Windows
                    ctx.fillRect(obstacle.x + 5, obstacle.y + 10, obstacle.width - 10, 20);
                    ctx.fillRect(obstacle.x + 5, obstacle.y + obstacle.height - 30, obstacle.width - 10, 20);
                    // Wheels
                    ctx.fillStyle = '#2c3e50';
                    ctx.fillRect(obstacle.x - 5, obstacle.y + 15, 5, 15);
                    ctx.fillRect(obstacle.x - 5, obstacle.y + obstacle.height - 30, 5, 15);
                    ctx.fillRect(obstacle.x + obstacle.width, obstacle.y + 15, 5, 15);
                    ctx.fillRect(obstacle.x + obstacle.width, obstacle.y + obstacle.height - 30, 5, 15);
                    break;
                    
                case 'bicycle':
                    // Draw bicycle
                    ctx.fillStyle = '#2c3e50';
                    // Frame
                    ctx.fillRect(obstacle.x + 10, obstacle.y, 5, obstacle.height);
                    ctx.fillRect(obstacle.x, obstacle.y + 40, obstacle.width, 5);
                    // Wheels
                    ctx.beginPath();
                    ctx.arc(obstacle.x + 5, obstacle.y + 10, 10, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.beginPath();
                    ctx.arc(obstacle.x + 5, obstacle.y + obstacle.height - 10, 10, 0, Math.PI * 2);
                    ctx.fill();
                    break;
            }
        }
    }
    
    checkCollisions(player) {
        for (let obstacle of this.obstacles) {
            if (Utils.checkCollision(player, obstacle)) {
                return obstacle;
            }
        }
        return null;
    }
    
    removeObstacle(obstacle) {
        const index = this.obstacles.indexOf(obstacle);
        if (index > -1) {
            this.obstacles.splice(index, 1);
        }
    }
    
    reset() {
        this.obstacles = [];
        this.obstacleInterval = 2000;
    }
}