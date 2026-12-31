{
    //window size
    window.document.getElementById("demo").innerHTML =
    "Browser window width: " + window.innerWidth + "px<br>" +
    "Browser window height: " + window.innerHeight + "px";
}
{
    //js screen
    document.getElementById("demo1").innerHTML ="Screen Width: " + screen.width +"<br>"+
     "Screen Height: " + screen.height+"<br>"+
     "Available Screen Width: " + screen.availWidth+"<br>"+
     "Screen Color Depth: " + screen.colorDepth+"<br>"+
     "Screen Pixel Depth: " + screen.pixelDepth;
}
{
    //Js location
    document.getElementById("demo2").innerHTML ="Page location is " + window.location.href+"<br>"+
    "Page hostname is " + window.location.hostname+"<br>"+
    "Page path is " + window.location.pathname+"<br>"+
    "Page protocol is " + window.location.protocol+"<br>"+
    "Port number is " + window.location.port;
}
{
    // Display browser history information
    document.getElementById("demo3").innerHTML = "History Length: " + history.length + "<br>" + // Get number of history entries
    "History State: " + history.state; // Get current history state
}
{
    //js navigator
    document.getElementById("demo4").innerHTML = "Cookies Enabled:"+navigator.cookieEnabled+"<br>"+
    "Browser Language:"+navigator.language+"<br>"+
    "Browser online:"+navigator.onLine+"<br>"+
    "Name of the browser: "+navigator.appName+"<br>"+
    "Application code name of the browser:"+ navigator.appCodeName+"<br>"+
    "Browser engine:"+ navigator.product+"<br>"+
    "Browser version:"+ navigator.appVersion+"<br>"+
    "Browser platform:"+  navigator.platform+"<br>"
    ;
}
{
    //js popup alerts
    function alertmsg() {
        alert("Example for Alert Message!!!");
    }
    //confirm alerts
    function confirmmsg(){
        let result="";
        if (confirm("Press ok to submit")){
            result="submitted successfully";
        }
        else{
            result="submission cancelled"
        }
        document.getElementById("demo5").innerHTML=result;  
    }
    //prompt alerts
    function promptmsg(){
        let person=prompt("May I know your Name:")
        if(person==""|| person=="null"){
            text="Invalid user name"
        }
        else{
            text="Welcome "+person+"<br>"+"This is vinith's javascript learning"
        }
        document.getElementById("demo5").innerHTML=text;
    }
}