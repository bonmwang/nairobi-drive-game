// Player car class

class Player {
    constructor(canvas, road) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.road = road;
        this.width = 50;
        this.height = 80;
        this.x = canvas.width / 2 - this.width / 2;
        this.y = canvas.height - 150;
        this.speed = 0;
        this.maxSpeed = 8;
        this.acceleration = 0.2;
        this.friction = 0.1;
        this.lives = 3;
        this.invulnerable = false;
        this.invulnerabilityTimer = 0;
    }
    
    update() {
        // Apply friction
        if (this.speed > 0) {
            this.speed = Math.max(0, this.speed - this.friction);
        } else if (this.speed < 0) {
            this.speed = Math.min(0, this.speed + this.friction);
        }
        
        // Update position
        this.x += this.speed;
        
        // Keep player within road boundaries
        const leftBoundary = this.road.getLeftBoundary();
        const rightBoundary = this.road.getRightBoundary() - this.width;
        
        if (this.x < leftBoundary) {
            this.x = leftBoundary;
            this.speed = 0;
        } else if (this.x > rightBoundary) {
            this.x = rightBoundary;
            this.speed = 0;
        }
        
        // Update invulnerability timer
        if (this.invulnerable) {
            this.invulnerabilityTimer--;
            if (this.invulnerabilityTimer <= 0) {
                this.invulnerable = false;
            }
        }
    }
    
    moveLeft() {
        this.speed = Math.max(this.speed - this.acceleration, -this.maxSpeed);
    }
    
    moveRight() {
        this.speed = Math.min(this.speed + this.acceleration, this.maxSpeed);
    }
    
    draw() {
        const ctx = this.ctx;
        
        // Draw car with flashing effect if invulnerable
        if (!this.invulnerable || Math.floor(this.invulnerabilityTimer / 10) % 2 === 0) {
            // Car body (Nairobi-style matatu colors)
            ctx.fillStyle = '#e74c3c';
            ctx.fillRect(this.x, this.y, this.width, this.height);
            
            // Car details
            ctx.fillStyle = '#c0392b';
            ctx.fillRect(this.x + 5, this.y + 5, this.width - 10, this.height - 10);
            
            // Windows
            ctx.fillStyle = '#2c3e50';
            ctx.fillRect(this.x + 10, this.y + 10, this.width - 20, 20);
            ctx.fillRect(this.x + 10, this.y + this.height - 30, this.width - 20, 20);
            
            // Headlights
            ctx.fillStyle = '#f1c40f';
            ctx.fillRect(this.x + 5, this.y + this.height - 10, 10, 5);
            ctx.fillRect(this.x + this.width - 15, this.y + this.height - 10, 10, 5);
            
            // Wheels
            ctx.fillStyle = '#2c3e50';
            ctx.fillRect(this.x - 5, this.y + 15, 5, 15);
            ctx.fillRect(this.x - 5, this.y + this.height - 30, 5, 15);
            ctx.fillRect(this.x + this.width, this.y + 15, 5, 15);
            ctx.fillRect(this.x + this.width, this.y + this.height - 30, 5, 15);
            
            // Nairobi-style decoration
            ctx.fillStyle = '#f1c40f';
            ctx.fillRect(this.x + 15, this.y + 5, this.width - 30, 5);
        }
    }
    
    takeDamage() {
        if (!this.invulnerable) {
            this.lives--;
            this.invulnerable = true;
            this.invulnerabilityTimer = 120; // 2 seconds at 60fps
            
            Utils.playSound('crashSound');
            
            return this.lives <= 0;
        }
        return false;
    }
    
    addLife() {
        if (this.lives < 5) {
            this.lives++;
        }
    }
    
    reset() {
        this.x = this.canvas.width / 2 - this.width / 2;
        this.y = this.canvas.height - 150;
        this.speed = 0;
        this.lives = 3;
        this.invulnerable = false;
        this.invulnerabilityTimer = 0;
    }
    
    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
}