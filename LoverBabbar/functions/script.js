// class Human{
//     age;
//     wt= 80;
//     #ht = 180;
//     Full_Name = "sana";

// const { log } = require("util");

// const { data } = require("browserslist");

//const { name } = require("commander");

//     constructor(newAge,newFullName,newPrivate) {
//         this.age = newAge;
//         this.Full_Name = newFullName;
//         this.#ht = newPrivate;
//     }
//     walking(){
//         console.log("I am walking",this.#ht)
//     }

//     eating(){
//         console.log("Human eating");
//     }

//     get fatchHight (){
//         return this.#ht;
//     }

//     set modifyHight(value){
//         this.#ht = value;
//     }

// }
// let obj = new Human(20,70,101);
// //console.log(obj.#Full_Name);
// //console.log(obj.age);
// console.log(obj.fatchHight);


// obj.walking();

// function sayName(myname = "wrong name",lastName = myname.toUpperCase()) {
//     console.log("my name is :", myname," ",lastName);
    
// }
// sayName();

// function solve(value={age:20,wt:90,FullName:"sana"}){
//     console.log("hiii....",value);
    
// }

// solve();

// function gteAge(){
//     return 190;
// }

// function utility(fullName= "babbar",age = gteAge()){
//     console.log(fullName ," ", age);
// }

// utility() ;

// console.log(Math.floor(1.9));//just smallest number
// console.log(Math.random(1.4));//print 1
// console.log(Math.ceil(1.6)); //print 2
// console.log(Math.abs(-5));//print 5
// console.log(Math.round());
// console.log(Math.sqrt(3));
// console.log(Math.cos(30));
//  let curr = new Date();
//  console.log(curr);

//  let date = new Date ('june 20 1998 07:15');
//  console.log(date);
 

//spread operator(...age);
// let  src = {
//     age:12,
//     wt:68,
//     ht:180
// }

// let dest = {};
// //cloning using iteration
// for(let key in src){
//     let newKey = key;
//     let newValue = src[key];
//     dest[newKey] = newValue;
    
// }
// src.age = 90;
// console.log("src",src);
// console.log("dest",dest);
// let src2 = {
//     name:"sana khatoon",
//     value:101
// }

// //let dest = {...src};
// let dest = Object.assign({},src,src2);
// src.age = 20;
// console.log("src",src);
// console.log("dest",dest);

// try{
//     console.log("hi...");
//     console.log("error ",x);

// }
// catch(err){
//    console.log(err);
// }

//let parent = document.querySelector('#mydiv');
// console.log(myDive);
// let newElemt = document.createElement('spna');
// newElemt.textContent = "This is my First Headding";
// console.log(newElemt);
// // myDive.insertAdjacentElement('beforebegin',newElemt);
// //myDive.insertAdjacentElement('afterend',newElemt);
// myDive.insertAdjacentElement('beforeend',newElemt);


// let myChild = document.querySelector('#fPara');
// parent.removeChild(myChild); 
// function changeText(event){
//     console.log(event);
    
//      let para = document.querySelector("#para");
//      para.textContent = 
//      "Hello, Asnad How are you !"
//      para.style.color = 'green';
//      para.style.fontSize = '2rem';
//      para.style.borderRadius= '10px';
//      para.style.fontFamily = 'Courier New';
//      para.style.fontWeight='900';
// }
// function newChangeText(){
//     let btn = document.querySelector("#btn");
//     btn.textContent= 
//     "Hello, I am fine !";
//      btn.style.color = 'aqua';
//      btn.style.fontSize = '2rem';
//      btn.style.borderRadius= '10px';
//      btn.style.fontFamily = 'Courier New';
//      btn.style.fontWeight='900';
// }

// let para = document.querySelector("#para");
// para.addEventListener('click',changeText);
// let btn = document.querySelector("#btn");
// para.addEventListener('click',newChangeText);

// para.removeEventListener('click',changeText);


// let anchorEle = document.getElementById('fanchor');

// anchorEle.addEventListener('click',function(event){
//      event.preventDefault();
//      anchorEle.textContent = "Click done";
// });

// anchorEle.addEventListener('click',()=>{

// })

// let paras = document.querySelectorAll('p');
// function alertPara(event){
//     if(event.target.nodeName === 'SPAN'){
//         alert("you have clickes on pra : "+event.target.textContent);
//     }
    

// }

// for(let i = 0; i<paras.length; i++){
//     let para = paras[i];
//     // para.addEventListener('click',function(){
//     //     alert("you have click on para:"+ i); //(i+1)
//     // })
//     para.addEventListener('click',alertPara , prinColo);

// }

// let div = document.getElementById("wrapper");
// div.addEventListener('click',alertPara);

//CODE ONE
// const t1 = performance.now();
// for(let i=0;i<=100;i++){
//     let para = document.createElement('p');
//     para.textContent = "this is para "+ i;
//     document.body.appendChild(para);
// }
// const t2 = performance.now();

// console.log("the total time is "+(t2 - t1));



// //CODE TWO
// const t3 = performance.now()
// let div = document.createElement('div');
// for(let i=0;i<=100;i++){
//     let para = document.createElement('p');
//     para.textContent = "this is para "+ i;
//     div.appendChild (para);

// }

// document.body.appendChild(div);
// const t4 = performance.now();
// console.log("total t4 and t3 is = "+(t4-t3));

// let fragment = document.createDocumentFragment();

// for(let i=1;i<=100;i++){
//     let para = document.createElement('p');
//     para.textContent = "this is a para "+i;
    // No reflow ande to repaint for the below line
//     fragment.appendChild(para);
// }

// the below line takes 1 reflow and 1 repaint
// document.body.appendChild(fragment);

// console.log("Hi, My name is ");

// setTimeout(()=>{
//     console.log("hi sana");
    
// },5000)

// console.log("end");
// console.log("end");
// console.log("end");
// console.log("end");
// console.log("end");

// let firstPromise = new promise((res,reject)=>{
//     console.log("Babbar");
//     reject(new ("Error"));
// })

// function myName(){
//     console.log("My Name is sana");
    
// }
// setTimeout(myName,4000);

// let firstPromise = new Promise((resolve,reject)=>{
//      setTimeout(function(){
//         console.log("Hi,My name is sana khatoon");
//      },5000);
// })

// let prom = new Promise((resolve,reject)=>{
//     let suess = true;
//     if(suess){
//         resolve("promise is fulfiled");
//     }else{
//         reject("promise is reject");
//     }
// })

// prom.then((message)=>{
//   console.log("Message is suuess " +message);
// }).catch((error)=>{
//     console.log("Error " +error);
// })

// prom.then((message)=>{
//    console.log("first mess" +message);
//    return "promise is fulfild seconde message";
// }).then((message)=>{
//    console.log("second mesg " + message);
//    return "promise is fullfilde third message";

// }).then((message)=>{
//     console.log("THird mesg " + message);

// }).catch((err)=>{
//    console.log("rejected " + err);
   
// }).finally((message)=>{
//     console.log("Hi, I am fanally!");
    
// })

// let promise1 = new Promise((resolve,reject)=>{
//    setTimeout(resolve,1000,"First");
// })

// let promise2 = new Promise((resolve,reject)=>{
//     setTimeout(resolve,2000,"Sconde");
//  })

//  let promise3 = new Promise((resolve,reject)=>{
//     setTimeout(resolve,3000,"Third");
//  })

//  Promise.all([promise1,promise2,promise3])
//  .then((value)=>{
//    console.log( value);
   
//  }).catch((err)=>{
//     console.log(err);
    
//  })

// async function getDate() {
//     setTimeout(function (){
//         console.log("Hi,Howw are you!");
        
//     },3000);
// }

// getDate();

// fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(json => console.log(json))

    //   async function getData(){
    //      let response = 
    //     await fetch('https://jsonplaceholder.typicode.com//comments?postId=1')

    //     let data = await response.json();
    //      console.log(data);
    //   }

    //   getData();

    // const myHeaders = new Headers();
    // myHeaders.append("Content-Type", "application/json");
    
    // const url = "https://jsonplaceholder.typicode.com/posts";
    // const options = {
    //   method: "POST",
    //   body: JSON.stringify({ username: "love babbar" }),
    //   headers: myHeaders,
       
    // };

    // async function detData(params) {
    //     const response = await fetch(url);
    //     let data = await response.json();
    //     console.log("get data response ", data);
    // }

    // async function posttDate(){
    //     const response = await fetch(url,options);
    //     let data = await response.json();
    //     console.log("post data response ", data);
        
    // }

    // async function processData(params) {
    //   await  posttDate();
    //    await detData();
        
    // }

    // processData()
    
    // function inti(){
    //     let name  = "Sana khan"
    //     function display(){
    //         console.log(name)
    //     }
    //     display();
    // }

    // inti(); 

    // function outerFun(){
    //     let name = "love Babbar";
    //     function innerFUn(){
    //         console.log(name);
            
    //     }
    //     return innerFUn;
    // }

    // let inner = outerFun();
    // inner();