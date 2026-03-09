let age = Number(prompt("Enter age"));
let citizen = prompt("Are you a citizen (true/false)?") === "true";

let eligible = age >= 18 && citizen;

console.log("Eligible to vote:", eligible);