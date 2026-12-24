document.body.appendChild(canvasElement);

window.onload = function(event) {
	init();
};

window.onresize = function(event) {
	measure();
};


function init() {
	muteMusic = false;
    muteSFX = false;
	measure();
	recreateWalls();
	//recreateWalls_stroke();
	
	setInterval(function() {
		update();
		draw();
	}, 1000/FPS);
	
	state = "preloader";
	initPreloader();
}

function update() {
	resetMouse();
	hotkeys();
	runGameTimer();
	if (state == "game") {
		if (!paused) {
			updateEnemies();
			updatePlayer();
			updateCoins();
			
			updateKeys();
			updateDoors();
			updateInstructions();
			winLevel();
		}
		updatePlayerRainbow();
	} else if (state == "preloader") {
		updatePreloader();
	} else if (state == "intermission") {
		if (!paused)
			updateIntermission();
	} else if (state == "level_select") {
		updateEnemies();
		updatePlayerRainbow();
	} else if (state == "finish") {
		updateFinish();
	}
}

function draw() {
	canvas.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
	
	if (state == "game") {
		drawWalls_fill();
		drawChecks();
		drawWalls_stroke();
		drawCoins();
		drawKeys();
		drawDoors();
		drawEnemies();
		drawPlayer();
		drawInstructions();
		if (mobile) {
            drawMobileControls();
        }
	} else if (state == "preloader") {
		drawPreloader();
	} else if (state == "intermission") {
		drawIntermission();
	} else if (state == "main_menu") {
		drawMainMenu();
	} else if (state == "level_select") {
		drawLevelSelect();
	} else if (state == "finish") {
		drawFinish();
	}
	if (state == "game" || state == "intermission")
		drawIGMenu();
	if (state == "game" || state == "level_select")
		drawBars();
	if (!mobile) {
        mobileControls();
    }
	drawBorder();

	// debug
	/*canvas.fillStyle = "blue";
	canvas.font = "Bold " + cwh(16) + "px Arial";
canvas.textAlign = "left";
	canvas.fillText("DEBUG: " + mouseX + ", " + mouseY + " / " +
Math.floor(mouseX / TILE_SIZE) + ", " + Math.floor(mouseY / TILE_SIZE), 7, 60 + cwh(BAR_TEXT_FIX));*/
	/*canvas.fillText("DEBUG: " + mouseX + ", " + mouseY + " / " +
		canvasWidth + ", " + canvasHeight, 7, 60 + BAR_TEXT_FIX);
	canvas.fillText(localStorage["whg_deaths"] + ", " + localStorage["whg_level"], cwh(7) + os.x, cwh(60 + BAR_TEXT_FIX) + os.y);
	canvas.fillText("DEBUG: " + enemies[23][0].simpleX + ", " + enemies[23][0].simpleY, 7, 60 + cwh(BAR_TEXT_FIX));*/
	
}

function measure() {
	canvasWidth = CANVAS_WIDTH;
	canvasHeight = CANVAS_HEIGHT;
	calcOffset();
}