// set timer 
{
    setTimeout(display,1000);
    function display(){
        text("WELCOME TO LEARN JAVASCRIPT")
    }
    function text (text){
        document.getElementById("demo0").innerHTML += text + "<br>";
    }
}
// set interval
{
    setInterval(display,1000);
    function display(){
        text("WELCOME TO LEARN JAVASCRIPT")
    }
    function text (text){
        document.getElementById("demo1").innerHTML = text + "<br>";
    }
}
{

   // Countdouwn timer
let a;

function countdown() {
    clearInterval(a);
    let count = 3;
    myDisplayer(count);
    a = setInterval(function () {
        count--;
        if (count === 0) {
            clearInterval(a);
            myDisplayer("GO!!!!!");
        } else {
            myDisplayer(count);
        }
    }, 1000);
}
function myDisplayer(message) {
    document.getElementById("demo3").innerHTML = message+"<br>";
}
}
{
    // js objects
    let team={
        first_person:"abc",
        second_person:"def",
        third_person:"ghi",
        fourth_person:"jkl"
    };
    document.getElementById("demo4").innerHTML= "First person of the team is:"+ team.first_person +"<br>" +
     "Second person of the team is :"+ team.second_person+"<br>";

     //empty object
     let a={};
     a.first_item="laptop";
     a.second_item="monitor";
     a.third_item="cpu";
     a.fourth_item="mouse";
     a.fifth_item="keyboard";

     document.getElementById("demo4").innerHTML+="The first item in the list is:"+a.first_item +"<br>" ;

     //object method
     a.para = function() {

    return this.second_item + " and " +
           this.third_item + " are the main parts.";}
     document.getElementById("demo4").innerHTML += a.para()+"<br>" ;

     //object constructors
     function student(name,id,tamil,english,maths,science,social){
        this.name = name;
        this.id = id;
        this.tamil = tamil;
        this.english= english;
        this.maths= maths;
        this.science= science;
        this.social= social;
     }
     let abc= new student("abc",1,57,67,86,75,50);
     let bca= new student("bca",2,97,87,89,68,87);
     let cba= new student("cba",3,77,84,90,87,90);
     document.getElementById("demo4").innerHTML += "mark of "+ bca.name +" in english is:"+ bca.english+"<br>" ;
}

//global scope
let v="vinith";
{
    document.getElementById("demo5").innerHTML = v +"<br>";
}

//function scope
{
    function add(a,b){
        return a+b;
        
    }
    document.getElementById("demo5").innerHTML += add(10, 10)+"<br>";
}
{
    // js hoisting

    let x=1000;
    document.getElementById("demo5").innerHTML += x+"<br>";
    let y;
    y=1000;
    document.getElementById("demo5").innerHTML += y+"<br>";
}
{
    //new date
    let x= new Date();
    
    document.getElementById("demo6").innerHTML = x.getFu();
}
{
    //array
    let names=["vini","vino","jaya","mani","lokesh"]
    document.getElementById("demo7").innerHTML = names[1];
}