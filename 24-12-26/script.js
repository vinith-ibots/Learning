{
    //creating set
    let a = new Set();
    document.getElementById("demo").innerHTML ="The set has " + a.size + " values."+"<br>";
    // Adding values to Set
    a.add("a");
    a.add("b");
    a.add("c");
    a.add("d");
    //size poperty
    document.getElementById("demo").innerHTML +="The set has " + a.size + " values."+ " <br>";
    //has method
    document.getElementById("demo").innerHTML +="The set has the value b: " + a.has("b") + " <br>";
    document.getElementById("demo").innerHTML +="The set has the value y: " + a.has("y") + " <br>";
    let fruits = new Set(["Apple", "Banana", "Orange", "Mango"]);
    // forEach() to access each element
    fruits.forEach(function(value) {
    document.getElementById("demo").innerHTML += value+ " <br>"});
    let numbers = new Set([10, 20, 30, 40, 50]);
    //value method
    for (let num of numbers.values()) {
    document.getElementById("demo").innerHTML += num + " <br>"};
    //entries method
    for (let num of numbers.entries()) {
    document.getElementById("demo").innerHTML += num + " <br>"};
    //union
    let uni=fruits.union(numbers);
    document.getElementById("demo1").innerHTML +=  [...uni].join(", ")+ " <br>";
    //intersection
    let inter=uni.intersection(numbers)
    document.getElementById("demo1").innerHTML +=  [...inter].join(", ")+ " <br>";
    //difference
    let dif=uni.difference(inter);
    document.getElementById("demo1").innerHTML +=  [...dif].join(", ")+ " <br>";
    //symmeteric dif
    fruits.add("kiwi");
    numbers.add("kiwi");
    document.getElementById("demo1").innerHTML += [...fruits] + " <br>";
    document.getElementById("demo1").innerHTML += [...numbers]+ " <br>";
    let union =fruits.union(numbers);
    document.getElementById("demo1").innerHTML +=  [...union].join(", ")+ " <br>";
    let sym=fruits.symmetricDifference(numbers);
    document.getElementById("demo1").innerHTML +=  [...sym].join(", ")+ " <br>";
    //is subset
    let sub = fruits.isSubsetOf(numbers);
    document.getElementById("demo1").innerHTML +=sub + " <br>";
    //is disjoint
    let dis=fruits.isDisjointFrom(numbers);
    document.getElementById("demo1").innerHTML +=dis+" <br>";
}
{
    // Creating a Map
    let students = new Map();
    // set method
    students.set("Name", "Vinith");
    students.set("Age", 22);
    students.set("Course", "AI & DS");
    students.set("Mark", 90);
    //get method
    document.getElementById("demo2").innerHTML +="Name: " + students.get("Name") + "<br>";
    //typeof method
    document.getElementById("demo2").innerHTML += typeof students+ "<br>";
    //size method
    document.getElementById("demo2").innerHTML +=students.size+ "<br>";
    //delete method
    students.delete("Mark")
    document.getElementById("demo2").innerHTML +=students.size+ "<br>";
    //has method
    document.getElementById("demo2").innerHTML +=students.has("Marks")+ "<br>";
    //values
    for (let stud of students.values()) {
    document.getElementById("demo2").innerHTML += stud + " <br>"};
    //key
    for (let stud of students.keys()) {
    document.getElementById("demo2").innerHTML += stud + " <br>"};
    //entries
    for (let stud of students.entries()) {
    document.getElementById("demo2").innerHTML += stud + " <br>"};
}
{
    //math constants
    //Euler number
    document.getElementById("demo3").innerHTML +=Math.E+ " <br>";
    //pi
    document.getElementById("demo3").innerHTML +=Math.PI+ " <br>";
    //round(x)
    document.getElementById("demo3").innerHTML +=Math.round(10.6)+ " <br>";
    //ceil
    document.getElementById("demo3").innerHTML +=Math.ceil(1.1)+ " <br>";
    //floor
    document.getElementById("demo3").innerHTML +=Math.floor(10.6)+ " <br>";
    //trunc
    document.getElementById("demo3").innerHTML +=Math.trunc(199.6)+ " <br>";
    //sign
    document.getElementById("demo3").innerHTML +=Math.sign(10.6)+ " <br>";
    //random
    document.getElementById("demo3").innerHTML +=Math.random()+ " <br>";
    //floor with random
    document.getElementById("demo3").innerHTML +=Math.floor(Math.random() * 100)+ " <br>";
}
let a="Ibots Inc pvt limited 1"
{
    //js regex
    //search
    document.getElementById("demo4").innerHTML +=a.search(/Ibots/g)+ " <br>";
    //match
    document.getElementById("demo4").innerHTML +=a.match(/Ibots/g)+ " <br>";
    //replace
    document.getElementById("demo4").innerHTML +=a.replace(/Ibots/g,"ibots")+ " <br>";
    let y= " I have 20 pens"
    //flags
    document.getElementById("demo4").innerHTML +=y.search(/have/i)+ " <br>";
    //class
    document.getElementById("demo4").innerHTML +=a.match(/[A-Z]/g)+ " <br>";
    document.getElementById("demo4").innerHTML +=a.match(/[^a-z]/g)+ " <br>";
    document.getElementById("demo4").innerHTML +=y.match(/[0-9]/i)+ " <br>";
    //meta characters
    document.getElementById("demo4").innerHTML +=y.search(/\w/i)+ " <br>";
    document.getElementById("demo4").innerHTML +=y.search(/\d/i)+ " <br>";
    document.getElementById("demo4").innerHTML +=y.search(/\s/i)+ " <br>";
    document.getElementById("demo4").innerHTML +=a.search(/\s/g)+ " <br>";
    //quantifiers
    document.getElementById("demo4").innerHTML +=a.match(/I+/g)+ " <br>";
    //assertions
    let beg=/^Ibots/;
    let result= beg.test(a)
    document.getElementById("demo4").innerHTML += result + " <br>";
    let end=/Ibots$/;
    let result1=end.test(a);
    document.getElementById("demo4").innerHTML += result1 + " <br>";
    //object
    //using test
    document.getElementById("demo4").innerHTML +=/b/g.test(a) + " <br>";
    //using exec
}