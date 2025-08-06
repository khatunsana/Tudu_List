//  let user;
//  document.getElementById("btn").onclick = function(){
//   user = document.getElementById("mytext").value
//   document.getElementById("h1").textContent = `HEllo ${user}`
// }

// let num =prompt("Enter number");
// num = Number(num);
// num += 1;
// console.log(num); 
let h1 = document.getElementById("h1");
 let mytext = document.getElementById("mytext");
let btn = document.getElementById("btn")
const PI = 3.14;
let radus;
let curl;
 btn.addEventListener("click",function(){
//    radus =  document.getElementById("mytext").value;
    radus = Number(radus);
   radus =  mytext.value;
    curl = 2 * PI * radus;
    h1.innerText = curl; 
 })