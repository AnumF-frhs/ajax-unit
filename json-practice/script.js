//TASK 1:

let profileRequest = new XMLHttpRequest();
profileRequest.open("GET", "profile.json");
profileRequest.onload = function () {

    let profile = JSON.parse(profileRequest.responseText);
    console.log("Name: " + profile.name);
    console.log("Grade: " + profile.grade);
    console.log("I am a senior: " + profile.isSenior);
    console.log("Second favorite food: " + profile.favoriteFoods[1]);
    console.log("How many favorite foods: " + profile.favoriteFoods.length);
  
  

}

profileRequest.send();



//TASK 2

// let playlist = new XMLHttpRequest();
// playlist.open("GET", "playlist.json");
// playlist.onload = function () {

//     let mySongs = JSON.parse(playlist.responseText);
//     console.log("First Song Title: " + playlist.title)
//     // console.log("Third Song Title: ")
//     // console.log("Last Song Title: " + playlist.length - 1)
   
  
  

// }

// playlist.send();