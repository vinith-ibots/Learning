//for loop

{
let num = 5;
for (let i = 1; i <= 10; i++) {
    document.getElementById("demo").innerHTML +=
        num + " x " + i + " = " + (num * i) + "<br>";
}}

//While loop

{
let i = 2;
while (i <= 20) {
    document.getElementById("demo1").innerHTML += "The even numbers are:"+i + "<br>";
    i += 2;
}
}

//do while loop

{
let a = 2;
do {
    document.getElementById("demo2").innerHTML +="The even number is: " + a + "<br>";
        a += 2;
} while (a <= 10);
}

//break
{
    let content=""
    for( let i =1;i<10;i++){
        if(i===6){break;}
        document.getElementById("demo3").innerHTML+=i +"<br>";
    }
}

//continue
{
    let content=""
    for( let i =1;i<10;i++){
        if(i===6){continue;}
        document.getElementById("demo4").innerHTML+=i +"<br>";
    }
}

// JavaScript Strings

{
    let name = "Vinith S";

    // Display string
    document.getElementById("demo5").innerHTML =
        "Original String: " + name + "<br>";

    // String length
    document.getElementById("demo5").innerHTML +=
        "String Length: " + name.length + "<br>";

    // Uppercase
    document.getElementById("demo5").innerHTML +=
        "Uppercase: " + name.toUpperCase() + "<br>";

    // Lowercase
    document.getElementById("demo5").innerHTML +=
        "Lowercase: " + name.toLowerCase() + "<br>";

    // Replace string
    document.getElementById("demo5").innerHTML +=
        "Replace: " + name.replace("Vinith S", "Vini") + "<br>";

    // Check string
    document.getElementById("demo5").innerHTML +=
        "Includes Vinith: " + name.includes("Vinith");
}