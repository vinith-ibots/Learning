{
    // String
    let name = "Vinith";

    // Number
    let age = 22;

    // Boolean
    let y = 5;
    let z = 6;

    // Undefined
    let city;

    // Null
    let salary = null;

    // BigInt
    let bigNumber = 12345678901234567890n;

    // Symbol
    let id = Symbol("unique");

    // Object
    let student = {
        studname: "Vinith",
        studage: 22
    };

    // Array
    let fruits = ["Apple", "Banana", "Orange"];

    // Function
    function greet() {
        return "Hello Vinith!";
    }

    // Display output
    document.getElementById("demo").innerHTML =
        "String: " + name + "<br>" +
        "Number: " + age + "<br>" +
        "Boolean: " + (y == z) + "<br>" +
        "Undefined: " + city + "<br>" +
        "Null: " + salary + "<br>" +
        "BigInt: " + bigNumber + "<br>" +
        "Symbol: " + id.toString() + "<br>" +
        "Object: " + student.studname + "<br>" +
        "Array: " + fruits + "<br>" +
        "Function: " + greet()+ "<br>";
        
    //typeof
    document.getElementById("demo").innerHTML +=
        "Name: " + typeof name + "<br>" +
        "Age: " + typeof age + "<br>" +
        "Salary: " + typeof salary + "<br>" +
        "Student: " + typeof isStudent + "<br>" +
        "City: " + typeof city + "<br>" +
        "Value: " + typeof salary+ "<br>";

    //NaN
    let x=250/"vini";
    document.getElementById("demo").innerHTML +=x +"<br>";

    //toLocaleString
    let amount = 2500000;
    let indianFormat = amount.toLocaleString("en-IN");
    let currency=amount.toLocaleString("en-IN",{style: "currency",currency: "INR"});

    document.getElementById("demo").innerHTML +=
        "Original Number: " + amount + "<br>" +
        "Indian Format: " + indianFormat + "<br>"+"currency:"+currency + "<br>";


    //percent
    let per=0.764;
    document.getElementById("demo").innerHTML+=per.toLocaleString("en-IN", {style: "percent"})+ "<br>";

    //type coercion
    let a = 10;
    let b = "20";
    document.getElementById("demo").innerHTML += (a+b)+ "<br>";
    document.getElementById("demo").innerHTML += (b-a)+ "<br>";

    //without Destructuring
    document.getElementById("demo").innerHTML += student.studname+ "<br>";
    //Destructuring
    let{studname,studage}=student
    document.getElementById("demo").innerHTML += studname+ "<br>";
    
    console.table(student);
    console.log(student)
}
{
    //trycatch
    function checkError() {
        try {
            let a = 10;
            let b = 0;
            if (b === 0) {throw new Error("Cannot divide by zero");
            }
            let result = a / b;
            document.getElementById("demo1").innerHTML ="Result: " + result;
        }
        catch (error) {
            document.getElementById("demo1").innerHTML ="Error: " + error.message+"<br>";
        }
}

}
console.warn("This is a warning!");
console.error("Something went wrong!");
{
    for (let i = 1; i <= 5; i++) {
    console.log("Number: " + i);
    document.getElementById("demo2").innerHTML+=i +"<br>";
}
}