function getMousePos(evt) {
    var rect = canvasElement.getBoundingClientRect();
    var scale = cwh(CANVAS_WIDTH) / CANVAS_WIDTH;
    return {
        x: (evt.clientX - rect.left - os.x) / scale,
        y: (evt.clientY - rect.top - os.y) / scale
    };
}

canvasElement.addEventListener("mousemove", function(evt) {
    var mousePos = getMousePos(evt);
	mouseX = mousePos.x;
    mouseY = mousePos.y;
}, false);

canvasElement.addEventListener("mousedown", function(evt) {
    mouseDown = true;
    clickButtons();
}, false);

canvasElement.addEventListener("mouseup", function(evt) {
    mouseDown = false;
}, false);

// not called in mobile version
function resetMouse() {
	if (justClicked) {
        justClicked = false;
    }
    else if (cursorType == 1) {
        $("#twhgCanvas").css("cursor", "auto");
        cursorType = 0;
    }
}