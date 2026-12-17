//TASK 1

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
    console.log("Third Song's Artist: " + `${playlist[2].artist}`);
    console.log("Last Song Title: " + `${playlist[playlist.length-1].title}`);

     console.log("Time for Song 1 and 2: " + sum);
   
  
  

}

//TASK 5

let newSong = { "title": "Eyes Wide Open","artist": "Sabrina Carpenter","minutes": 4.5, "explicit": false };
let newString = JSON.stringify(newSong);
console.log(JSON.stringify(newSong));

myPlaylist.send();




//TASK 3

let myTeam = new XMLHttpRequest();
myTeam.open("GET", "team.json");
myTeam.onload = function () {

    let team = JSON.parse(myTeam.responseText);

    console.log("Team Name: " + team.teamName);
    console.log("The Coach's Years: " + team.coach.yearsCoaching);
    console.log("First player's name: " + team.players[0].name);
    console.log("Third player's position: " + team.players[2].position)
    console.log("Coach's Name: " + team.coach.name);
    console.log("# of team members: " + team.players.length);
    console.log("Last player's #: " + team.players[3].number);

  
   
  
}
myTeam.send();


//TASK 4

let menuRequest = new XMLHttpRequest();
menuRequest.open("GET", "menu.json");
// menuRequest.open("GET", "menus.json"); //status is 404 (syntax error)
menuRequest.onload = function () {

    let menu = JSON.parse(menuRequest.responseText);
    console.log(menuRequest.status); //200 :)
    console.log("Menu Date: " + menu.date + " and " + "How many items: "+  menu.items.length);
     console.log("Second Menu Item: " + menu.items[1].item);
     console.log("Price for Pizza and Salad: " + (menu.items[0].price + menu.items[2].price));

 
 
  
  

}

menuRequest.send();



/* EXIT TICKET

1. JSON.parse() turns responseText into an object you can use.
2. console.log(team.players[2].position);
3. The status was 404. It means there was an error because
the file wasn't found. 


*/
