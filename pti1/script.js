// // let onbtn = document.querySelector(".on");
// // let offbtn = document.querySelector(".off");
// // let imag = document.querySelector("div");
// // onbtn.addEventListener("click", function(){
// //    imag.style.backgroundColor = "yellow";
// // });
// // offbtn.addEventListener("click",function(){
// //     imag.style.backgroundColor = "";
// // })

// let score = 890;
// //score = 200;
// console.log(score);

// let firstName = "sana";
// let age = 19;
// console.log(`Hye..My name is ${firstName} my age is ${age}`);

//

// let onbtn = document.querySelector(".on");
// let offbtn = document.querySelector(".off");
// let bo = document.querySelector("body");

// onbtn.addEventListener("click",()=>{
//     bo.style.backgroundColor = "black";
// })

// offbtn.addEventListener("click",()=>{
//     bo.style.backgroundColor = "";
// })

// let upercase = function (str){
//     return str.toUpperCase();
// }
// let lowercase = function (str){
//     return str.toLowerCase();
// }
// let tran = function (str,fun){
//     return fun(str );
// }

// console.log(tran("hello",upercase));
// let time = document.querySelector("#time");
// setInterval(() => {
//     let date = new Date ();
//    time.innerHTML =  date.toLocaleTimeString();
// },1000);
// let box = document.querySelector("#box1");
// let box1 = document.querySelector("#box2");
// let box2 = document.querySelector("#box3");
// let box3 = document.querySelector("#box4");
// let para = document.querySelector(".time")
// let tare = ()=>{
//    let rating = [{emoji:"",
//    fName:"Give us rating"}
// ];
//      for (const key in rating) {
//              rating[key]
//      }
// }
//  tare();
// setInterval(() => {
//     let dat = new Date ();
//     para.innerHTML = dat.toISOString();
// }, 1000);

// box.addEventListener("click",()=>{
//    let rating = {emoji:"😊",fName:"sana"};

//      box.style.backgroundColor = "yellow";
//      para.innerText = rating.emoji
// })
// box1.addEventListener("click",()=>{
//     box1.style.backgroundColor = "yellow";
//     setInterval(() => {
//         let dat = new Date ();
//         para.innerHTML = dat.getMilliseconds();
//     }, 2000);
// })
// box2.addEventListener("click",()=>{
//     box2.style.backgroundColor = "yellow";
// })
// box3.addEventListener("click",()=>{
//     box3.style.backgroundColor = "yellow";
// })
// let obj = {
//     name :"sana",
//     rollNo:12,
//     cgp:6,
// }
// for (let key in obj) {
//      console.log(key,"=",obj[key]);
// }

// let Fullname = "sanaKhatoon";
// for (let iterator of Fullname) {
//     console.log(iterator);
// }
// let mark = [85,97,44,37,76,60];
// let sum = 0;
// for (let val of mark) {
//      sum = sum + val ;
// }
//  let avg = sum / 6;
//  console.log(avg);

// let itmes = [250,645,300,900,50];

// for (let index = 0; index < itmes.length; index++) {
//     let priceOff = itmes[index] / 10;
//     itmes[index] = itmes[index] - priceOff
//     console.log(priceOff);

// }
// console.log(itmes);

// for (let val of itmes) {
//     priceOff = val / 10;
//     val = val - priceOff
// }
// let arr = ["Bloomber","Microsoft","Uber","Google","IBM","Netflix"];
// console.log(arr);
//  let newArr = arr.splice(3,2);
//  console.log(newArr);
// console.log(arr);
// console.log(arr.shift());
// console.log(arr);
// console.log(arr.splice(1,1,"Ola"));
// console.log(arr);
// console.log(arr.push("Amazone"));
// console.log(arr);
// function vowels(str) {
//   let count = 0;
//   for (let char of str) {
//     if (
//       char === "a" ||
//       char === "e" ||
//       char === "i" ||
//       char === "o" ||
//       char === "u"
//     ) {
//       console.log(char);
//       count++;
//     }
//   }
//   console.log(count);
// }
// vowels("apple");
// let vowels = (str) => {
//     let count = 0;
//   for (let char of str) {
//     if (
//       char === "a" ||
//       char === "e" ||
//       char === "i" ||
//       char === "o" ||
//       char === "u"
//     ) {
//       console.log(char);
//       count++;
//     }
//   }
//     return console.log(count);;
   
// };
//  vowels("apple");
// let are = [1,2,3,4,5];
// console.log(are);
// are.forEach((val)=>{
//     console.log(val*val);;
// });

// let arr = [1,2,3,4,5,6,7,8,9];
// let nweAraay = arr.filter((val)=>{
//    return val%2 === 0;
// })
// console.log(arr);
// console.log(nweAraay);

// let array = [1,2,3,4];

// let newArray = array.reduce((acc,curr)=>{
//     return acc < curr ? acc : curr;
// });
//  console.log(newArray );

// let arr = [25,90,98,96,94,78];
// console.log(arr );
// let newArr = arr.filter((pre)=>{
//    return pre >= 90;
// });
//  console.log(newArr);

// let user = prompt("Ente number");
// let num = [];
// for(let i = 1;i<=user;i++){
//     num[i-1] = i;
// }
// console.log(num);
// let newArr = num.reduce((sum,curr)=>{
//   return sum * curr;
// });
// console.log(newArr);

// console.log(5 + '5');
// console.log(5 - '5');

// let h = document.querySelector("h2");
// h.innerText = h.innerText + "javaScript from Apna collage"

//  let divs = document.querySelectorAll(".box");
//  let idx = 1;
//  for (let div of divs) {
//      div.innerText = `value ${idx}`;
//      idx++;
//  }
 
// divs[0].innerText = "new unique value 1";
// divs[1].innerText = "new unique value 2";
// divs[2].innerText = "new unique value 3";


// let se = document.querySelector("div");
// let id = se.getAttribute("class")
// console.log(id);
// let q = se.getAttribute("id");
// console.log(q);
// let a = se.setAttribute("class","sana");
// console.log(a);
// let a1 = se.setAttribute("id","new");
// console.log(a1);

// let btn = document.createElement("button");

// btn.innerText = "Click me";
//  document.querySelector("body").prepend(btn);
//  btn.style.backgroundColor = "red";
//  btn.style.color = "white";
//  btn.style.padding = "20px";
//  btn.style.borderRadius = "5px";
//  btn.style.border = "none";
//  let para = document.createElement("body");
// let para= document.querySelector("p");
// para.setAttribute("class","newClass");

// para.classList.add("newClass");

// let btn = document.querySelector("button");
// btn.addEventListener('click',()=>{
//     console.log("hi");
//    let a = 1;  
//     a++;
//     console.log(a);
// })

// let btn = document.querySelector(".btn");
// let darl = "light";
// btn.addEventListener('click',()=>{
//     if(darl === "light"){
//        darl = "dark" 
//       document.querySelector("body").style.backgroundColor = "black"
//     }else{
//         darl = "light";
//       document.querySelector("body").style.backgroundColor = "white"
        
//     }
//})

// let btn1 = document.querySelector(".btn");
// let body = document.querySelector("body");

//    const arr = ["red","pink"];
//   let ad =  arr.forEach(() => {
//         console.log(arr);
//    });
   
 
//     btn1.addEventListener("click",()=>{
//         body.style.backgroundColor = ad;
//     })

//  const students = {
//     fullNmae :"sana",
//     marks:89,
//     printMarks : function(){
//         console.log("marks",this.marks);
//     },
//  }
//    console.log(students);
//    printMarks();

// class ToyotaCar{
//   constructor(brand , milage){
//      console.log("creating new object");
//      this.brand = brand;
//      this.milage = milage;
//   }
//     start(){
//        console.log("start");
//     }
//     stop(){
//       console.log("stop");
//     }
//     // setBrand(brand){
//     //     this.brand = brand;
//     // }
// }

// let myObe  = new ToyotaCar("breeza",101);
// console.log(myObe);
// let lexus = new ToyotaCar("auto",50);
// console.log(lexus);
 
// class Persion{
//   constructor(){
//     console.log("enter parent constructor");

//     this.sapies = "homo sapies";
//   }
//    eat(){
//      console.log("eat");
//    }
//    sleep(){
//     console.log("sleep");
//    }

// }

// class Engineer extends Persion{
//   constructor (branch){
//     console.log("enter child constructor");
//     super(); // to invoke class constructor
//      this.branch = branch; 
//     console.log("exit child constructor");

//   }
//   work(){
//     console.log("solve problem, build somthing");
//   }
// }

// let engObj = new Engineer("chemical engineer");
//  let fullNmae = 'sana';
//  for (let item of fullNmae) {
//       console.log(item);
//  }


 //prompt("Enter week");
//  let number = prompt("number");
// switch (number) {
//   case 1:
//     console.log("sunday");
//     break;
//     case 2:
//       console.log("Monday");
//       break;
//       case 3:
//         console.log("Thusday");
//         break;
      
//   default:
  
// }

// let data = "secreate information";
// class users{
//    constructor(name,email){
//        this.name = name;
//        this.email = email;
//    }
//     viewDetails(){
//       console.log("data",data);
//     }
//     worl(){
//        console.log("sana");
//     }

// }
//  class Admine extends users{
//     constructor(name,email){
//         super(name,email);
       
//     }
//     edit(){
//        data = "some new value"
//     }
//  }
// let us1 = new users("sana","@12sajhd");
// let ad= new Admine("asdmine","@qe244");

// let arr= [1,2,3,4,5,6,8,7,4,6];
// let sj= arr.filter((a)=>{
//    return (a%2 != 0);
// });
// console.log(sj);

// const sum = ()=>{
//   return  new Promise ((resole,error)=>{
//     setInterval(() => {
//       console.log("Allah ");
//       resole("sucess");
//     }, 3000);
//   })
// }
// sum().then((re) => {
//    console.log(re);
// });