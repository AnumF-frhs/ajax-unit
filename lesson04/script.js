// 4

// NOTES FOR JSON
//JSON is a text format for storing/sending data
//JSON stands for JavaScript Object Notation

//it's just text...
//server use it to send data to web pages b

//ex
/*
{
  "name": "Biscuit",
  "type": "dog",
  "age": 4,
  "vaccinated": true,
  "toys": ["ball", "rope"]
}
*/

//this looks just like a JavaScript object!
//{} wrap the whole object
//each line is a "key": "value" pair
//pairs are separated by commas

//JSON Rules
//keys must be in double quotes (i.e. "name")
//text values use double only, never single quotes
//no comma after last item, like in objects
//no comments allowed in JSON
//you can't hold functions in JSON....

//converting JSON to JavaScript object
// JSON.parse() and JSON.stringify()

//EX:
//JSON.parse(text); //text = responseText
//JSON.stringify(object); //object = variable

//CLASS PRACTICE EX 1
let text = '{"name": "Biscuit", "age": 4}'; //string of an object
let pet = JSON.parse(text);
console.log(pet.name); //Biscuit
console.log(pet.age); //4

let pet2 = '{"name": "Biscuit", "age": 4}';
let text2 = JSON.stringify(pet2);
console.log(text2);
console.log(text2.name); //undefined

//why parse? because it only works with objects, not text 

//CLASS PRACTICE EX 2
let text3 = '{"name": "Maya", "grade": 12, "classes": ["Web", "Math"]}';
//we have an array in this one
let student = JSON.parse(text3);
console.log(student.name); //Mata
console.log(student.grade); //12
console.log(student.classes[0]); // Web
console.log(student.classes.length); //2


