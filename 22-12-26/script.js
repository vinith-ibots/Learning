{
    //js methods
    let a =["vini","vino","jaya","mani","lokesh"]
    //a.length
    document.getElementById("demo").innerHTML= a.length+"<br>";
    //a.tostring
    document.getElementById("demo").innerHTML+= a.toString()+"<br>";
    //a.at
    document.getElementById("demo").innerHTML+= a.at(3)+"<br>";
    //a.join
    document.getElementById("demo").innerHTML+= a.join("/")+"<br>";
    //push and pop
    a.push("ravi");
    document.getElementById("demo").innerHTML+= a+"<br>";
    a.push("gopal");
    document.getElementById("demo").innerHTML+= a+"<br>";
    a.pop();
    document.getElementById("demo").innerHTML+= a+"<br>";
    //array shift
     a.shift()
    document.getElementById("demo").innerHTML+=a+"<br>";
     a.unshift("vini")
    document.getElementById("demo").innerHTML+=a+"<br>";
    //delete
    delete a[3];
    document.getElementById("demo").innerHTML+=a+"<br>";
    //sort
    document.getElementById("demo").innerHTML+=a.sort()+"<br>";
    let numbers = [10, 20, 30, 40, 50, 30];
    // indexOf()
    document.getElementById("demo").innerHTML +=numbers.indexOf(30) + "<br>";
    // lastIndexOf()
    document.getElementById("demo").innerHTML +=numbers.lastIndexOf(30) + "<br>";
    // includes()
    document.getElementById("demo").innerHTML +=numbers.includes(40) + "<br>";
    // find()
    document.getElementById("demo").innerHTML +=numbers.find(num => num > 25) + "<br>";
    // findIndex()
    document.getElementById("demo").innerHTML +=numbers.findIndex(num => num > 25) + "<br>";
    // findLast()
    document.getElementById("demo").innerHTML +=numbers.findLast(num => num > 25) + "<br>";
    // findLastIndex()
    document.getElementById("demo").innerHTML +=numbers.findLastIndex(num => num > 25)+ "<br>";
    // Ascending order
    numbers.sort((a, b) => a - b);
    document.getElementById("demo").innerHTML +="Ascending: " + numbers + "<br>";
    // Descending order
    numbers.sort((a, b) => b - a);
    document.getElementById("demo").innerHTML +="Descending: " + numbers + "<br>";//sort with numbers
    // Reverse
    numbers.reverse();
    document.getElementById("demo").innerHTML +="Reverse: " + numbers;
}
{
    //creating set
    let a = new Set();
    document.getElementById("demo1").innerHTML ="The set has " + a.size + " values."+"<br>";
    // Adding values to Set
    a.add("a");
    a.add("b");          
    a.add("c");
    a.add("d");
    document.getElementById("demo1").innerHTML +="The set has " + a.size + " values.";
}