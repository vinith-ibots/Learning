{
    //acessing html element
    document.getElementById("demo").innerHTML= "Hello Everyone!!! "
    //dom api and property
    document.getElementById("demo").innerHTML= "Good morning!!! "+"<br>"
    //selecting Elements
    //by id
    document.getElementById("demo").innerHTML+= "Selected by Id"
    //by tag name
    document.getElementsByTagName("h1")[0].innerHTML ="Javascript Learning";
    //classname
    document.getElementsByClassName("demo")[0].innerHTML="Selected by class name";
    //query selector
    document.querySelector(".query").innerHTML="selected by Query selector using class"+"<br>";
    //changing html
    document.querySelector("#query").innerHTML+="selected by Query selector using id";
    //changing attribute
    //changing image source
    document.getElementById("img").src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBtWc-YMMMeDIhDzeH5zdrm6Zo-utdwxY9mVyt_1RpOw&s=10";
    //changing css
    document.getElementById("demo1").style.cssText="color:white;background-color:blueviolet; font-size: 25px;text-align: center;  border: 2px solid black;";
}
{
    document.getElementById("myForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (name == "" || pass == "") {
        document.getElementById("demo3  ").innerHTML ="Please fill all fields";
    }
    else {
        document.getElementById("demo3").innerHTML ="Login Successful";
    }
});
}
{
    // onload
function loadPage() {
    alert("Page Loaded Successfully");
}

// onchange
function changeValue(value) {
    document.getElementById("demo2").innerHTML =
        "Selected Color: " + value;
}

// onclick
function clickButton() {
    document.getElementById("result").innerHTML =
        "Button Clicked!";
}

// onmouseover
function mouseOver(element) {
    element.style.color = "red";
}

// onmouseout
function mouseOut(element) {
    element.style.color = "black";
}

// onkeydown
function keyPress() {
    document.getElementById("key").innerHTML =
        "You pressed a key!";
}
}