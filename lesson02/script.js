//2

//ex of AJAX code in JS

//function 1
let num1 = 5;
let num2 = 3;
function addNumbers () {
    let sum = num1 + num2;
    console.log(sum);

}
//function 2
function statement () {

    console.log("This is a very cool statement.");
}

function greetName () {
    console.log("Hello, Ashley. C:");
}

setTimeout(greetName, 3000);
setTimeout(statement, 2000);
setTimeout(addNumbers, 1000);

/*
no matter what order the setTimeout calls are made,
the functions will execute based on their specified delays.

REMEMBER, IT IS NOT TOP TO BOTTOM!!!!!!
WE ARE TELLING IT TO RUN AT A CERTAIN TIME.
*/