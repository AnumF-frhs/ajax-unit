//3  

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