{let a=5;
let b=6;
let x= a+b;
// addition of a and b is x
document.getElementById("add").innerHTML =
 "the addition of 5 + 6 is "+ x;}
 
 // changing element
{const language=["PYTHON","C","JAVA","CSS","JAVASCRIPT"]
language[0]=["HTML"]
document.getElementById("demo").innerHTML = language; }

//js operators
// arithmetic operator
{
    let x=20;
    let y=20;
    let z=x+y;
    document.getElementById("demo1").innerHTML=" x has "+ x +" rupees and y has "+ y +" rupees.in total they had "+z +" rupees." 
}
// assignment operator
{
    let x=50;
    x-=25
    document.getElementById("demo2").innerHTML="the value of x is "+ x
}
//comparison operator
{
    let a=10;
    let b=20;
    let c= a<b;
    document.getElementById("demo3").innerHTML=" the value of a is lesser than b:   "+ c ;
}
//if condition
{
    let age=20;
    let text="you are eligible for voting"
    if(age<18){
        text="you are not eligible for voting"
    }
    document.getElementById("demo4").innerHTML=text
}
// else condition
{
    let a=100;
    let b=50;
    if(a>b){
        text="a is greater"
    }
    else{
        text="b is greater"
    }
    document.getElementById("demo5").innerHTML=text
}
// nested if
{
    let age = 50;
    let voter_id= "yes"
    if(age>=18){
        if(voter_id=="yes"){
            text="Eligible for voting"
        }
    }
    else{
        text="Not eligible for voting"
    }
    document.getElementById("demo6").innerHTML=text
}
//elif condition
{
    let a=50;
    let b=50;
    if(a>b){
        text="a is greater"
    } 
    else if(a=b){
        text="a is equal to b"
    }
    else{
        text="b is greater"
    }
    document.getElementById("demo7").innerHTML=text
}
//ternary operator
{
    let x=50;
    let b =(x>10)? "greater":"lesser";
    document.getElementById("demo8").innerHTML=b;
}
// switch
{
    let a = 10;
    let b = 5;
    let operator = "&";

    let result;

    switch (operator) {
        case "+":
         result = a + b;
            break;

        case "-":
         result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            result = a / b;
             break;

        default:
            result = "Invalid operator";
}
document.getElementById("demo9").innerHTML =
    "Result: " + result;

}
//js Boolean
{
    let a = 18;
    document.getElementById("demo01").innerHTML= " Is the given value is equal ? "+ (a==20); 
}
// js logical
{
    let a=10;
    let b=20;
    document.getElementById("demo02").innerHTML = (b<a || a<b) + "<br>" + 
    (a==b|| a!=b) + "<br>" + 
    (a<=10||a>10);
    
}
