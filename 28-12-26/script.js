{
    //keypress using key
    document.onkeydown=function(event){
        document.getElementById("demo").innerHTML="You Pressed:"+event.key;
    }
    //keypress using code
    // document.onkeydown=function(event){
    //     document.getElementById("demo").innerHTML="You Pressed:"+event.code;
    // }
}
{
    //load events
    document.addEventListener("DOMContentLoaded", function () {
        document.getElementById("demo1").innerHTML = "HTML is loaded!";
    });

    //image load
    let img = document.getElementById("image")
    img.addEventListener("load", function () {
        document.getElementById("demo2").innerHTML = "Image loaded!";
    });
}
{
    // Event management
    let add = document.getElementById("event");
    let i = 0;
    function addition() {
        i++;
        document.getElementById("demo3").innerHTML = i;
    }
    add.addEventListener("click", addition);
    
    //block event
    const link = document.getElementById("prevent");
    link.addEventListener("click", function (event) {
        event.preventDefault();
        document.getElementById("demo4").innerHTML = "Link blocked!";
    });
     

    //on input
    function upperCase() {
        let x = document.getElementById("text");
        x.value = x.value.toUpperCase();
    }
}