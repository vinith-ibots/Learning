{
    let jsonString = '{"name":"John","age":25}'; // JSON stored as a string
    document.getElementById("demo").innerHTML = jsonString; // Display JSON string
}
{
    let jsonValues = { // Create JavaScript object with JSON-compatible values
    name: "vinith", // String value
    age: 22, // Number value
    isStudent: true, // Boolean value
    address: null, // Null value
    subjects: ["Java", "JS"], // Array value
    marks: { math: 90 } // Nested object
    };
    document.getElementById("demo1").innerHTML = // Display object values
    jsonValues.name + "<br>" + // Access name property
    jsonValues.age + "<br>" + // Access age property
    jsonValues.isStudent + "<br>" + // Access boolean property
    jsonValues.subjects[0] + "<br>" + // Access first array element
    jsonValues.marks.math; // Access nested object property

}
{
    // parse
    let detail = '{"name":"vinith","age":22,"course":"JavaScript"}';
    let obj = JSON.parse(detail);
    document.getElementById("demo2").innerHTML = obj.name + ", " + obj.age + ", " + obj.course+"<br>";
}
{
    //stringify
    let details = {"name":"vinith","age":22,"course":"JavaScript"};
    let json = JSON.stringify(details);
    document.getElementById("demo3").innerHTML = json;
}
{
    let json = { name: "John", age: 25 }; // Create JavaScript object
    let xml = "<student><name>John</name><age>25</age></student>"; // Create XML string
    document.getElementById("demo4").innerHTML = // Display both formats
     "JSON: " + JSON.stringify(json) + "<br>" + // Convert object into JSON string
     "XML: " + xml; // Display XML string
}
{
    function getLocation() { // Function to get user's location
    if (navigator.geolocation) { // Check whether geolocation is supported
        navigator.geolocation.getCurrentPosition( // Request current location
            function(position) { // Run when location is successfully received
                document.getElementById("demo5").innerHTML = // Display coordinates
                    "Latitude: " + position.coords.latitude + "<br>" + // Get latitude
                    "Longitude: " + position.coords.longitude; // Get longitude
            },
            function(error) { // Run if location request fails
                document.getElementById("demo5").innerHTML = error.message; // Display error
            }
        );
    } else { // Run if geolocation is unsupported
        document.getElementById("demo5").innerHTML =
            "Geolocation not supported"; // Display unsupported message
    }
}

}