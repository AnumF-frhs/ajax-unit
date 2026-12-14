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

let myPlaylist = new XMLHttpRequest();
myPlaylist.open("GET", "playlist.json");
myPlaylist.onload = function () {

    let playlist = JSON.parse(myPlaylist.responseText);
    let sum = playlist[0].minutes + playlist[1].minutes;
    console.log("Number of Songs: " + playlist.length)
    console.log("First Song Title: " + `${playlist[0].title}`);
    console.log("Third Song Title: " + `${playlist[2].artist}`);
    console.log("Last Song Title: " + `${playlist[playlist.length-1].title}`);

     console.log("Time for Song 1 and 2: " + sum);
   
  
  

}

myPlaylist.send();

//TASK 5
//TASK 3


// let profileRequest = new XMLHttpRequest();
// profileRequest.open("GET", "profile.json");
// profileRequest.onload = function () {

//     let profile = JSON.parse(profileRequest.responseText);
//     console.log("Name: " + profile.name);
//     console.log("Grade: " + profile.grade);
//     console.log("I am a senior: " + profile.isSenior);
//     console.log("Second favorite food: " + profile.favoriteFoods[1]);
//     console.log("How many favorite foods: " + profile.favoriteFoods.length);
  
  

// }

// profileRequest.send();
