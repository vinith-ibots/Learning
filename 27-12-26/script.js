

//Click
document.onclick = function() {
    document.getElementById("demo").innerHTML = "Mouse Clicked";
};

//Double Click
document.ondblclick = function() {
    document.getElementById("demo").innerHTML = "Double Clicked";
};

//Mouse Down
document.onmousedown = function() {
    document.getElementById("demo").innerHTML = "Mouse Button Pressed";
};

//Mouse Move
document.onmousemove = function() {
    document.getElementById("demo").innerHTML = "Mouse Moving";
};

//Mouse Leave
document.onmouseleave = function() {
    document.getElementById("demo").innerHTML = "Mouse Left";
};

//Context Menu
document.oncontextmenu = function(event) {
    event.preventDefault();
    document.getElementById("demo").innerHTML = "Right Clicked";
};

//Wheel
document.onwheel = function() {
    document.getElementById("demo").innerHTML = "Mouse Wheel Scrolled";
};

// Drag Start
document.ondragstart = function() {
    document.getElementById("demo").innerHTML = "Dragging Started";
};

//Drop
document.ondrop = function(event) {
    event.preventDefault();
    document.getElementById("demo").innerHTML = "Element Dropped";
};

//mouse position
document.onmousemove = function(event) {
    document.getElementById("demo1").innerHTML =
    "X Position: " + event.clientX +
    "<br>Y Position: " + event.clientY;
};