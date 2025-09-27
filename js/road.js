// Road management class

class Road {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = 600;
        this.x = (canvas.width - this.width) / 2;
        this.markings = [];
        this.curve = 0;
        this.curveSpeed = 0.001;
        this.speed = 5;
        this.trees = [];
        this.buildings = [];
        
        this.initMarkings();
        this.initEnvironment();
    }
    
    initMarkings() {
        // Create road markings (lane dividers)
        for (let i = 0; i < 30; i++) {
            this.markings.push({
                x: this.x + this.width / 2 - 5,
                y: i * 60 - 30,
                width: 10,
                height: 30
            });
        }
    }
    
    initEnvironment() {
        // Create trees along the road
        for (let i = 0; i < 20; i++) {
            this.trees.push({
                x: Math.random() < 0.5 ? this.x - 100 : this.x + this.width + 50,
                y: i * 200 - 100,
                width: 40,
                height: 80,
                type: Math.floor(Math.random() * 3) // Different tree types
            });
        }
        
        // Create buildings in the background
        for (let i = 0; i < 15; i++) {
            const side = Math.random() < 0.5 ? 'left' : 'right';
            this.buildings.push({
                x: side === 'left' ? this.x - 300 : this.x + this.width + 50,
                y: i * 300 - 150,
                width: 200,
                height: 150 + Math.random() * 200,
                windows: Math.floor(Math.random() * 10) + 5
            });
        }
    }
    
    update() {
        // Update road curve for winding effect
        this.curve += this.curveSpeed;
        this.x = (this.canvas.width - this.width) / 2 + Math.sin(this.curve) * 100;
        
        // Update road markings
        for (let marking of this.markings) {
            marking.y += this.speed;
            if (marking.y > this.canvas.height) {
                marking.y = -30;
            }
            marking.x = this.x + this.width / 2 - 5;
        }
        
        // Update trees
        for (let tree of this.trees) {
            tree.y += this.speed * 0.7; // Trees move slower for parallax effect
            if (tree.y > this.canvas.height) {
                tree.y = -200;
                tree.x = Math.random() < 0.5 ? this.x - 100 : this.x + this.width + 50;
            }
        }
        
        // Update buildings
        for (let building of this.buildings) {
            building.y += this.speed * 0.5; // Buildings move even slower
            if (building.y > this.canvas.height) {
                building.y = -300;
                building.x = Math.random() < 0.5 ? this.x - 300 : this.x + this.width + 50;
                building.height = 150 + Math.random() * 200;
            }
        }
        
        // Gradually increase speed for difficulty
        if (this.speed < 12) {
            this.speed += 0.0005;
        }
    }
    
    draw() {
        const ctx = this.ctx;
        
        // Draw sky gradient
        const skyGradient = ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        skyGradient.addColorStop(0, '#87CEEB'); // Light blue at top
        skyGradient.addColorStop(1, '#1a1a2e'); // Dark blue at bottom
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw distant Nairobi skyline (simplified)
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(0, this.canvas.height - 150, this.canvas.width, 150);
        
        // Draw buildings
        ctx.fillStyle = '#34495e';
        for (let building of this.buildings) {
            ctx.fillRect(building.x, building.y, building.width, building.height);
            
            // Draw windows
            ctx.fillStyle = '#f1c40f';
            const windowWidth = 15;
            const windowHeight = 20;
            const windowSpacing = 10;
            
            for (let i = 0; i < building.windows; i++) {
                const row = Math.floor(i / 3);
                const col = i % 3;
                ctx.fillRect(
                    building.x + 20 + col * (windowWidth + windowSpacing),
                    building.y + 20 + row * (windowHeight + windowSpacing),
                    windowWidth,
                    windowHeight
                );
            }
            ctx.fillStyle = '#34495e';
        }
        
        // Draw trees
        ctx.fillStyle = '#27ae60';
        for (let tree of this.trees) {
            // Tree trunk
            ctx.fillStyle = '#8B4513';
            ctx.fillRect(tree.x + 15, tree.y + 40, 10, 40);
            
            // Tree top
            ctx.fillStyle = tree.type === 0 ? '#27ae60' : tree.type === 1 ? '#2ecc71' : '#1e8449';
            ctx.beginPath();
            ctx.arc(tree.x + 20, tree.y + 30, 25, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // Draw road
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(this.x, 0, this.width, this.canvas.height);
        
        // Draw road markings
        ctx.fillStyle = '#f1c40f';
        for (let marking of this.markings) {
            ctx.fillRect(marking.x, marking.y, marking.width, marking.height);
        }
        
        // Draw road edges
        ctx.strokeStyle = '#f1c40f';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(this.x, 0);
        ctx.lineTo(this.x, this.canvas.height);
        ctx.moveTo(this.x + this.width, 0);
        ctx.lineTo(this.x + this.width, this.canvas.height);
        ctx.stroke();
        
        // Draw road shoulders
        ctx.fillStyle = '#7f8c8d';
        ctx.fillRect(this.x - 50, 0, 50, this.canvas.height);
        ctx.fillRect(this.x + this.width, 0, 50, this.canvas.height);
    }
    
    getLeftBoundary() {
        return this.x + 30;
    }
    
    getRightBoundary() {
        return this.x + this.width - 30;
    }
    
    getSpeed() {
        return this.speed;
    }
}