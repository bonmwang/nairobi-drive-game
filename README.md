```javascript
# Nairobi Drive Game

An exciting driving game set in the streets of Nairobi, Kenya. Navigate through traffic, avoid obstacles, and experience the unique challenge of driving in one of Africa's most vibrant cities.

## Features

- 🚗 Realistic driving physics with acceleration and friction
- 🚌 Dodge matatus, potholes, and other Nairobi-style obstacles
- 🌆 Beautiful scenery with Nairobi skyline and environment
- 📱 Responsive design that works on desktop and mobile devices
- 🎮 Simple controls using arrow keys or touch
- 💾 Local high score storage

## How to Play

1. Use the **left and right arrow keys** to steer your car
2. Avoid obstacles on the road:
   - 🚌 Matatus (red minibuses)
   - 🕳️ Potholes  
   - 🚗 Other cars
   - 🚲 Bicycles
3. Try to achieve the highest score possible
4. You have 3 lives - crash into obstacles to lose lives
5. Game ends when all lives are lost

## Installation and Running

### Option 1: Using VS Code Live Server (Recommended)

1. Download and install [VS Code](https://code.visualstudio.com/)
2. Install the "Live Server" extension by Ritwick Dey
3. Open the project folder in VS Code
4. Right-click on `index.html` and select "Open with Live Server"
5. The game will open in your default browser

### Option 2: Using Python Simple HTTP Server

1. Make sure you have Python installed
2. Open terminal/command prompt in the project directory
3. Run:
   - For Python 3: `python -m http.server 8000`
   - For Python 2: `python -m SimpleHTTPServer 8000`
4. Open your browser and go to `http://localhost:8000`

### Option 3: Direct File Opening

1. Simply open `index.html` in your web browser
2. Note: Some browsers may restrict audio playback with this method

## Project Structure
nairobi-drive-game/
├── index.html # Main HTML file
├── css/
│ └── style.css # All styling and responsive design
├── js/
│ ├── game.js # Main game controller
│ ├── player.js # Player car class
│ ├── obstacles.js # Obstacle management
│ ├── road.js # Road and environment
│ └── utils.js # Utility functions
├── assets/
│ ├── images/ # Game assets (skyline, vehicles)
│ └── sounds/ # Audio files
└── README.md # This file

text

## Customization

You can easily customize the game by:

- Modifying obstacle types and frequencies in `js/obstacles.js`
- Adjusting game difficulty in `js/road.js` (speed increases)
- Changing visual styles in `css/style.css`
- Adding new power-ups or game mechanics

## Browser Compatibility

This game works on all modern browsers including:
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## Technologies Used

- HTML5 Canvas for graphics
- Vanilla JavaScript (ES6+)
- CSS3 with gradients and animations
- Web Audio API for sound effects

## Future Enhancements

- [ ] Add power-ups (extra lives, temporary invincibility)
- [ ] Implement different game modes (time trial, endless)
- [ ] Add more Nairobi landmarks and environments
- [ ] Include Kenyan music soundtrack
- [ ] Add multiplayer support

## Contributing
-Feel free to fork this project and submit pull requests with improvements!

## License
-This project is open source and available under the MIT License.

## Instructions to Run from VS Code:
1.Create the project folder structure as shown above
2.Save each file in its appropriate location with the correct name
3.Open VS Code and install the "Live Server" extension if you haven't already
4.Open the project folder in VS Code
5.Right-click on index.html in the file explorer
6.Select "Open with Live Server"

--The game will automatically open in your default browser
```