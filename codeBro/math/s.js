// console.log(Math.random()*3); 
// let max  = 100;
// let min = 50;
// let randomNum = Math.floor(Math.random()*(max-
//  min) + min);
// console.log(randomNum);

// let btn = document.getElementById("btn");
// let label1 = document.getElementById("label1");
// let label2 = document.getElementById("label2");
// let label3 = document.getElementById("label3");
// let max = 6
// let min = 1;
// let randomNum1 ;
// let randomNum2 ;
// let randomNum3 ;

// btn.addEventListener("click",()=>{
//    randomNum1 =  Math.floor((Math.random() * max) ) + min;
//    randomNum2 =  Math.floor((Math.random() * max) ) + min;   
//    randomNum3 =  Math.floor((Math.random() * max) ) + min;   

//    label1.innerText = randomNum1;
//    label2.innerText = randomNum2;
//    label3.innerText = randomNum3;

// });

// let la = document.getElementById("label");
// let btn = document.getElementById("add");
// let inpu = document.getElementById("input");
// let inp1 = document.getElementById("input1");
// let sum  = 0;
// let num = 0;
// let total = 0;
// btn.addEventListener("click",()=>{
//    // let sum =  inp1.value;
//    // sum =   Number(sum);
//    // let num = inpu.value;
//    // num =  Number(num)
//    // let totalNum = sum + num;
//    // la.innerText = totalNum;
//    addSum();
// })

// function addSum() {
//    let sum =  inp1.value;
//    sum =   Number(sum);
//    let num = inpu.value;
//    num =  Number(num)
//    let totalNum = sum + num;
//    la.innerText = totalNum;
// }
 
// let input = document.getElementById("mylabel");
// let result = document.getElementById("sub");
// let para = document.getElementById("result");
// let age ;

// result.addEventListener("click",()=>{
//    age = input.value;
//    age = Number(age);
//    if(age >= 60){
//       // console.log("you are adult");
//       para.innerText = "you are adult"
//    } else if(age <= 18){
//       para.innerText = "you are teenage"
        
//    }else{
//       para.innerText = "you are child"
      
//    }
   
//    // para.innerText = age;
// })

let ta = document.getElementById("tax");
let ta1 = document.getElementById("tax1");
let Mango = true;
let Banana = true;
ta1.addEventListener("click",()=>{
   if(Mango){
     ta1.style.backgroundColor = "green";
     ta1.innerText = `your are right`  
   }
   
})
ta.addEventListener("click",()=>{
   if(Banana){
     ta.style.backgroundColor = "red";
     ta.innerText =`wrong `;  
   }
   
})
