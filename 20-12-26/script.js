// interpolation
{
    let a="Vinith ";
    let b="studing";
    document.getElementById("demo").innerHTML=`${a} is ${b} javascript`
}
//string methods
{
    let text = "Ibots office works    !!!";
    document.getElementById("demo1").innerHTML=text.charAt(1)+ "<br>";

    // charcode
    document.getElementById("demo1").innerHTML+=text.charCodeAt(1)+ "<br>";

    //at
    document.getElementById("demo1").innerHTML+=text.at(1)+ "<br>";

    document.getElementById("demo1").innerHTML+= text[1]+ "<br>";

    //slice
   document.getElementById("demo1").innerHTML+=text.at(1)+ "<br>";
    
    //trim
    document.getElementById("demo1").innerHTML+=text.trim() +"<br>";

    //repeat
    document.getElementById("demo1").innerHTML+=text.repeat(2) +"<br>";

}

// string search
{
    let text="Ibots office works Ibots"

    //indexof
    document.getElementById("demo2").innerHTML=text.indexOf("works") +"<br>";
    
    //search
    document.getElementById("demo2").innerHTML+=text.search("office") +"<br>";

    //match
    let match=text.match(/Ibots/g);
    document.getElementById("demo2").innerHTML+=match.length +"<br>";

    //includes
    document.getElementById("demo2").innerHTML+=text.includes("works")+"<br>";

    //stars with
    document.getElementById("demo2").innerHTML+=text.startsWith("works")+"<br>";
    
}
// {
//     let a=0;
//     do{
//         document.getElementById("demo3").innerHTML+="welcome"+"<br>";
//         a++;
//     }
//     while(a<=2);
// }
// {
//     let i=0;
//     while(i<=2){
//         document.getElementById("demo3").innerHTML+="welcome"+"<br>";
//         i++;
        
//     }

// }
{
    
    for(i=0;i<2;i++){
        document.getElementById("demo3").innerHTML+=i+"<br";
        console.log(i)
    }
}
//Js numbers
{
    let x=100;
    let y=9999999999999999;
    document.getElementById("demo5").innerHTML=x + "<br>" + y +"<br>";
}
{
    //to string
    let a=1000;
    document.getElementById("demo5").innerHTML+= a.toString()+"<br>"
    document.getElementById("demo5").innerHTML+= a.toString(4)+"<br>"
    
    //to exponential
    document.getElementById("demo5").innerHTML+= a.toExponential(1)+"<br>"
    
    //to fixed
    let b= 55.6001;
    document.getElementById("demo5").innerHTML+= b.toFixed()+"<br>"

    //to precision
    document.getElementById("demo5").innerHTML+= b.toPrecision(4)+"<br>"

    //no propertis
    let c=Number.EPSILON;
    document.getElementById("demo5").innerHTML+=c+"<br>";

    //max_value
    let d=Number.MAX_VALUE;
    document.getElementById("demo5").innerHTML+=d+"<br>";
    
    //min value
    let f = Number.MIN_VALUE;
    document.getElementById("demo5").innerHTML += f +"<br>";
}
{
    //normal function
    function Hello() {
        return "welcome";
    }
    let greet= Hello();
    document.getElementById("demo6").innerHTML = greet+"<br>";

    //ex function
    function add(x,y){
        return x + y;

    }
    let addition=add(25,50);
    document.getElementById("demo6").innerHTML+="The addition of two no. is:"+ addition +"<br>"

    //functions inside fn
    function addi(a, b) {
        return a + b;
    }

    function additionResult(a, b) {
        document.getElementById("demo6").innerHTML +=
            "The addition of numbers is: " + addi(a, b)+"<br>";
    }

    additionResult(20, 30);

    // button function
    function button() {
        document.getElementById("demo7").innerHTML ="This is Vinith's JavaScript learning"+"<br>";
    }

    //function arrow
    let sub=(a,b)=>a-b;
    let subraction=sub(80,68)
    document.getElementById("demo6").innerHTML += "subraction of this two numbers :"+ subraction;
}
