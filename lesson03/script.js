//3  

//NOTES:

//built-in JS Object
//sends a request to a server and receives a response
//AJAX uses XMLHttpRequest objects to update a page w/o reloading it C:

//var name is xhr 

/*
(creating a request)
var xhr = new XMLHttpRequest();

we are building a new object
//let xhr is a variable that stores the request

*/

//MORE VARIATIONS...ANY VARIABLE NAME WORKS. 
// EACH LINE CREATES A SEPARATE REQUEST OBJECT.
/*
let request = new XMLHttpRequest();
let request = new XMLHttpRequest();
let userRequest = new XMLHttpRequest();
*/

//METHODS: 
//METHODS ALWAYS HAVE (), and have parameters

//EXAMPLES:

//open(method, url) --> sets up request: what kind and where to.
//method: GET, POST, PUT, DELETE, etc. (GET: gets data, POST: sends data)
//url: a file name or web address
//file names:"data.json", "picture.jpg"

//ex code:
//xhe.open("GET", "data.json");
//xhe.open("POST", "http://example.com/submit");


//send() --> sends the request 
//open() only sets up the request. nothing is sent until you call send().
//call send() last.



//setRequestHeader(name, value)

//PROPERTIES:
//info about requests

//readyState= progress of request, 0-4 (4=done)

//only one we can see are 2 from the console.




// status --> server's answer code (200,404,500)
//statusText --> status in words, like "OK"
//responseText --> the data the server sent back as text
//onload --> a function that runs when the response arrives

// EX:

// console.log(xhr.readyState);
//keep send at the bottom.

console.log("JS File is Working");

let xhr = new XMLHttpRequest();
//nothing inside ()
xhr.open("GET", "data.json"); //if we have a missing file, status code would be 404.

xhr.onload = function () {

    console.log(xhr.status) //in console, it logs 200 :)
    console.log(xhr.responseText) //logs json info
}
xhr.onreadystatechange = function () {
    console.log(xhr.readyState); //logs 2,3,4 --> we get this info first
}
xhr.send();

//nothing will log to the console because there isn't anything 

let dogRequest = new XMLHttpRequest();
dogRequest.open("GET", "https://dog.ceo/api/breeds/image/random")

dogRequest.onload = function () {

    console.log(dogRequest.status); //in console, it logs 200 :)
    console.log(dogRequest.responseText); //logs pic of a dog, click the link. it gives a random pic of a dog. when you reload it, you get a different dog.
}

dogRequest.onreadystatechange = function () {
    console.log(dogRequest.readyState); //logs 2,3,4
}

dogRequest.send()


//EXIT TICKET
/*

1. let xhr = new XMLHttpRequest();

2. .send()

3. There is a error made by the user, like a syntax error. The code failed.

4. It is a property. You can tell by the number values given to see if it is ready. (0-4).
*/




