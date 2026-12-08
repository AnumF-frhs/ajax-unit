//2

//ex of AJAX code in JS
let num1 = 5;
let num2 = 3;
function addNumbers () {
    let sum = num1 + num2;
    console.log(sum);

}

function statement () {

    console.log("This is a very cool statement.");
}

function third () {
    console.log("This is the third function.");
}

setTimeout(third, 3000);
setTimeout(statement, 2000);
setTimeout(addNumbers, 1000);

//