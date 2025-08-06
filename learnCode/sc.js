 //funtion scope
//  function funScope(){
//     var a = 67;
//     console.log(a);
// }
//  funScope();

//  // block scope
//   function blockfun() {
//      let a = 56;
//      console.log(a);
//   }
//    blockfun();

// //dynamcall typed lang
// let a = 2;
// a = 'sana';
// console.log(a);

// statically typed lang
// int a = 23;
//float  a = 'sana';

//primitive data type
// number****************
// Infinity
// NaN
// let num = 2;
// let num2 = 2.4;
// console.log(num,num2);
// let num3 = 9/0
// console.log(num3);

// let num4 = 'sana'/4;
// console.log(num4);
// string*****************
// let myName = 'sana';
// console.log(typeof myName);
//boolean***************
//  let bool = true;
//  console.log(typeof bool,bool);
//undefine***************
//  let a ;
//  console.log(typeof a,a);
//null*********************
// let b = null;
// console.log(typeof b,b);
//bigint*************
// let a = 1232432432453654653272n;
// console.log(typeof a,a);
//symbol**********************
// let na = Symbol('sana');
// console.log(typeof na,na);

//non primitive data type
//object****************
//   let student ={
//     name:'sana',
//     roll:12,
//   }
//    console.log(typeof student,student);
//array


// type conversion...........
//two types of conversaion
//1. implicit-> automatically done by js engine according tp nedd of given opration during execution time
//2. explicit -> maually done by programmer or deveoper at the time of writing the code.
//1. value to string // syntax-> string(value),value.string();
//2. value to number-> syntaX-> NUMBER(VAlue);
//3. value to boolean // syntax-> Boolean(value)

//vaule to string 
//1. number to string
//2. boolean to string
//let num = 12;
// console.log(num);
// console.log(typeof String(num),num);
//console.log(typeof num.toString(),num);

// let name = 'sana';
// console.log(typeof Number(name));

// //truety and falsey
// let bool = 1;
// console.log(typeof Boolean(bool));
// console.log(Boolean(bool));

// type coercion
// console.log(13+2+'sama');
// console.log('sana'+12+4);
// console.log(12/'6');
// console.log('4'/8);


// let arr = [1,2,3,4,4];
// for (const iterator of arr) {
//     console.log(iterator);
// }

// let mydetails={
//     name:"sana",
//     coruse:{
//         py:"python",
//         js:"javascript"
//     },
//     price:1999,
//     // "num nam":23,


// }
//  let persion = new Object();
//  persion.name="sna";
//  persion.price = 34;
//  console.log(persion);
// for (const key in mydetails) {
//     console.log(mydetails[key]);
// }
// console.log(mydetails.coruses?.py);
//console.log(mydetails.coruse.py);
// console.log(mydetails["name"]);
// console.log(mydetails["num nam"]);
// let change = mydetails.price = 67;
// delete mydetails.price
// console.log(change);

//function expression...
//name function
//  let muFun = function (a,b) {
//     return a*b;
// }
// console.log(muFun(2,3));
// console.log(muFun(4,3));
// console.log(muFun(7,3));
//  let sum = (a,b)=>{
//       return a+b;
//  }
//  console.log(sum(2,3));

// let check = (str)=>{
// let vowels = "aeiouAEIOU";

//     let count = 0;
//     for (const cha of str) {
//         if(vowels.includes(cha)){
//            count++;
//         }
//      }
//     return count;
// }

// console.log(check("khatoonsana"));

// (function print() { // iife
//    console.log("hi"); 
// })();

// let swap = function (a,b) {
//     console.log("a = ",a);
//     console.log("b = ",b);

//     let temp = a;
//     a = b;
//     b = temp;
//     console.log("a = ",a);
//     console.log("b = ",b);
// }

// swap(4,5)

// let num = [1,2,3,4,5,6,7,8,9];
// let newArr = (num)=>{
//   return num*2;  
// } 
//    let upfate =    num.map(newArr);
//    console.log(upfate);

//filter
// let num = [1,2,3,4,5,6,7,8,9];
//  let newArr = (num)=>{
//    return num < 3;  
//  } 
//     let upfate =num.filter(newArr);
//     console.log(upfate);
    
//reducse
// let num = [1,2,3,4,5,6,7,8,9];
  
// let print = num.reduce((priviousvale,currentvalue)=>{
//     priviousvale = priviousvale + currentvalue
//     return priviousvale;
// },0);

// //chaining..
// let sums = num.filter((five)=>{
//     return five >= 5;
// }).reduce((accumulator,cureent)=>{
//         return     accumulator + cureent
// },0);
// console.log(sums);
// // console.log(print);


// let employees=[
//     {id:1,name:"sana",dipartment:"sales",salary:3000,year:2024},
//     {id:2,name:"rani",dipartment:"marketing",salary:4000,year:2025},
//     {id:3,name:"sara",dipartment:"hr",salary:5000,year:2028},
//     {id:5,name:"hasan",dipartment:"finace",salary:6000,year:2025},
//     {id:6,name:"rasan",dipartment:"finace",salary:7000,year:2025},
//     {id:7,name:"rohan",dipartment:"finace",salary:8000,year:2025},


// ]
// //    let sa =  employees.map((emp)=>{
// //        return emp.salary*2
// //     });
// //     console.log(sa);

// // let sa =  employees.map((emp)=>{
// //     return emp.id +"0"
// //  });
// //  console.log(sa);

// let sa =  employees.filter((emp)=>{
//     return emp.salary > 5000;
//  }).map((name)=>{
//       return name.name;
//  });
//  console.log(sa);

//  let a = employees.reduce((acc,curr)=>{
//     return acc + curr.id;
//  },0);
//  console.log(a);


//date...
//let date = new Date();
// console.log(date.toISOString());
// console.log(date.toLocaleString());
// console.log(date.toDateString());
// let  d  = Date.now();
// console.log(d);

 //let d = new Date("2012 3 23");
//  console.log(d.toLocaleString());

//getMethod...
//console.log(d.getDay());

//setMethod...
//console.log(d.setDate(24));

// function factoic(n) {
//     if(n==0||n == 1) {
//         return 1;
//     }
//     return n*factoic(n-1);
// }
//  console.log(factoic(5))

//number...................
// const num = new Number(100);
// console.log(num.toString());
// console.log(num.toFixed());
// console.log(num.toPrecision(5));
// console.log(num.toLocaleString()); //10,00,00

//math.................
// console.log(Math.round(2.345));//2.345 = 2
// console.log(Math.round(2.845));//2.845 = 3
// console.log(Math.ceil(6.04)); 6.04 means 7 
//console.log(Math.floor(2.9999)); same value hoga like 2
//console.log(Math.min(1,5,8,4)); min = 1
//console.log(Math.max(1,5,8,4)); max = 8
//console.log(Math.pow(2,4));
//console.log(Math.sqrt(4));

// const ramdonNum = Math.floor(Math.random()*10 + 1);
// console.log(ramdonNum);
// let min =10;
// let max = 20;
// const num2 = Math.floor(Math.random()*(max-min+1))+min;
// console.log(num2);


///DOM

// let di = document.getElementById("box");
// console.log(di);

// let b = document.getElementsByClassName("sivClass");
// console.log(b);

// let t = document.getElementsByTagName=("span");
// console.log(t);

// let a = 4;
// for(let i = 0;i<=a;i++){
//     let sr = "1";
//     console.log(
//         sr.repeat(i)
//     );
// }

// const btn = document.querySelector(".btn");
// const h =document.querySelector("h1");

// btn.addEventListener("click",()=>{
//    h.innerText = "hi"
//    h.style.color = "red";
// })

// btn.style.background = "red";
// btn.style.color = "white";
// btn.style.padding = 10+"px"
// btn.addEventListener("click",()=>{
//     btn.classList.add("btn1");
//     // btn.classList.remove("btn1");

// })
/*
  innerHTML
    <h1>Website Name</h1>
  outerHTML
  textContent
  innerText
*/
// const dic = document.querySelector(".intro");
// console.log(dic.innerHTML);
// console.log(dic.outerHTML);
//console.log(dic.innerText);
//console.log(dic.textContent);
// dic.innerText = "learn coding";
// dic.textContent = "sana";

/*
 getAttribute
 setAttribute
 hasAttribute
 removeAttribut
 */
// let d = dic.getAttribute("class");
// console.log(d);
// let d = dic.setAttribute("class","sana");
// console.log(d);

// let d = dic.hasAttribute("class"); //true or fasle
// console.log(d);
// let d = dic.removeAttribute("class");
// console.log(d);

// const divEle = document.querySelector(".container");
// console.log(divEle);

// const para = document.createElement("p");
// //divEle.appendChild(para)
// para.textContent = "this is a para";
// para.classList.add("para")

/*
 append()
 prepend()
 before()
 after()
 */
//divEle.append("sana",para) //add last element
//divEle.prepend(para) // add first lelemt
//divEle.before(para)
// divEle.after(para);

// const grandParent = document.querySelector(".grand-parent");
//console.log(grandParent);

// const child = document.querySelector(".child");
//   console.log(child);
// const next = document.querySelector("#next");

/*
   downward
   upwards
   sideways
 */

   //downward*****************
  //  console.log(grandParent.children[0]);
  //grandParent.children[0].style.backgroundColor="red";

  //upwards*****************
  // console.log(child.parentElement.parentElement
  // );
  // console.log(child.closest(".grand-parent"));

  //sodeways***************
  // console.log(child.nextElementSibling);
  //console.log(next.previousElementSibling);

  // const brn = document.querySelector(".btn");
  // brn.onclick = function (){
  //   console.log("hi");
  // }

  // brn.addEventListener('click',(e)=>{
  //      // console.log("k");
  //      //console.log(e.target.innerHTML);
  //     //  brn.classList.add("para");
  // })

  // function click1() {
  //    console.log("ji");
  // }
  // function click2() {
  //    console.log("hi");
  // }

  // brn.addEventListener('click',click1);
  // brn.addEventListener('click',click2);

  // brn.removeEventListener('click',click1)

 //event flow*******************************
 
// const outrt = document.querySelector(".outer");
// const btn = document.querySelector(".btn");
// outrt.addEventListener('click',()=>{
//   console.log("div");
//   //outrt.innerText = "sana";
// },false)
// btn.addEventListener('click',(e)=>{
//     console.log("hii");
//     //outrt.innerText = "sana";
//     e.stopPropagation();
// },false)

//priventDefault()

// const goog = document.getElementById("goo");

// goog.addEventListener('click',(e)=>{
//      console.log("hi");
//     //  e.preventDefault();
// 
// })

//errore heandly*************************
// try{
//    console.log(sona);
//    console.log("try block will throw you an errore");
// }catch(err){
//       console.log(err.name);
//       console.log(err.message);
//        console.log("hgiurgiurgfj");
// }
// finally{
//    console.log("this is finally");
// }

// custom Error***********************************
// const custom = new Error ("kishan is not define ")
// custom.name = "kishan"
// let name = prompt("enter your name");
// const err = new Error("Required")
// err.name = "Error";
// try{
//     //  throw new Error ("kishan is not define");
//     if(name === ""){
//       throw err;
//     }
//     console.log(name);
//     //throw custom;
// }catch(e){
//     console.log(e.name);
//     console.log(e.message);

// }

// this***********************
// strict mode,non strict\

//this substitution

//"use strict"
// function na() {
//    console.log(this);
// }

// na();
// const obj = {
//    a:20,
//    b:30,
//   c: function() {
//       console.log(this.a);
//    }
// }
// "use strict"
// function s() {
//   const obj = {
//     a:20,
//     b:30,
//    c: ()=> {
//        console.log(this);
//     }
//  }
//     obj.c();
// }
//   s();

// const obj = {
//   a:20,
//   b:30,
//  c: function() {
//     const y  = ()=>{
//      console.log(this);
        
//     }
//      y();
//   }
// }
// obj.c();


//call()*************
// const obj ={
//    name:"sana",
//    rollNo:23,

//    printDetail:function (state) {
//       console.log(this.name+" "+this.rollNo+" "+state);
//    }
// }

//  //obj.printDetail()

//  const student = {
//     name:"sana",
//     rollNo:56,
//  }

//  //obj.printDetail.call(student,"delhi")
//  //obj.printDetail.apply(student,["delhi"])

//  const d = obj.printDetail.bind(student,"de");
//  d()

// const jos = {
//   "name":"sana",
//   ""
// }

// json*****************
// const obj = {
//   fullNmae: "sana",
//    rollNo:29,
//    couse:"js",
// }
// // stringfy();
// const js = JSON.stringify(obj);
// console.log(js);

// // parse()
// const p =JSON.parse(js);
// console.log(p);

//hoisting************


//na();
// ki();
// console.log(num);
// console.log(num1);

  
// // var num = 20;
// let num = 20;
// const num1 = 20;


// // function na() {
// //   console.log("hi js");
// // }

// var ki = ()=>{
//    console.log("hi");
// }

// ASYNCHRONOUS JAVASCRIPT\

//CALLBACKE FUNCTION SETTIME OUT  ASYNS AWAIT PROMISE

// SETTIMEOUT AND SETINTERVAL
// const btn = document.querySelector(".btn");
// const btn1 = document.querySelector(".btn1");

// let timeOut;
// btn.addEventListener("click",()=>{
//     timeOut = setTimeout(() => {
//      console.log("Hi,sana");
//    }, 2000);

//    console.log("first");
// })

// btn1.addEventListener("click",()=>{
//    clearTimeout(timeOut);
// })
// const para = document.querySelector(".para");
// btn.addEventListener("click",()=>{
//    timeOut = setInterval(() => {
//      para.innerHTML += `<p>learn coding</p>`
//    }, 2000);

// })

// btn1.addEventListener("click",()=>{
//    clearInterval(timeOut)
// })

//callback function 
// setTimeout(prinName,100);

// function prinName() {
//   console.log("hi");
//   //document.write("hi")
// }

// const btn = document.querySelector(".btn");
// btn.addEventListener("click",prinName);

// function sun(a,b,callback) {
//   let results = a + b;
//   callback(results)
  
// }

// function showResult(results) {
//    console.log(results);
// }

// sun(2,4,showResult )

//callbackhell*********************
// menu(function(){
//    groceriees(function(){
//       cook(function(){
//          tables(function(){
//            Serv()
//          })
//       })
//    })
// })

// promise
// const variable = new Promise((res,reject)=>{
//   const name = "sana";
//   if(name == "san"){
//     res("promise is fullfild");
//   }else{
//     reject("promise is failed");
//   }
  
// });
//  console.log(variable);

//then...
// function fetchData(){
//   return new Promise ((resolve,reject)=>{
//       console.log("fecching data");
//       setTimeout(() => {
//        const number =  Math.random() > 0.3
//         if(number === true){
//            const data = {
//              id:2,
//              name:"sana",
//              course:"javaScript",
//              courseDuration:3
//            }
//            resolve(data);
//         }else{
//            reject("fecting data is failed")
//         }
//       }, 2000);
//   })
// }


// function handleRe(data){
//   console.log("data fetched successfully",data);
// }
// function handleReject(err){
//   console.log("data fetched unsuccessfully",err);
// }

//  fetchData().then(handleRe,handleReject);

// promiseChaining...........
//  function getUser(useId){
//   return new Promise((resolve)=>{
//       console.log("fetcing data");
//       setTimeout(() => {
//         resolve({useId:
//           useId,
//           userName:"sana",
//       });
//       }, 5000);
//   })
//  }

//  function fetPost(useId){
//       return new Promise((resolve)=>{
//         console.log("fetching user post... ");
//         setTimeout(() => {
//             resolve([{postId:1,content:"post1"},
//                {postId:2,content:"post2"}
//             ])
//         }, 5000);
//      })
//  }

//  function getDetails(posts){
//     return new Promise((resolve)=>{
//          console.log("fecting account details...");
//          setTimeout(() => {
//             resolve({userName:"sana123",follower:4000});
//          }, 5000);
//  })
//  }
  
//  getUser(1).then((user)=>{
//     console.log("user:",user);

//     return fetPost(user.useId);
//  }).then((posts)=>{
//      console.log("posts",posts);
//      return getDetails(posts);
//  }).then((details)=>{
//     console.log("details",details);
//  }).catch((err)=>{
//     console.log("error",err);
//  })

//API................
//  let reponse = fetch("https://jsonplaceholder.typicode.com/todos/1");
//  reponse
//  .then(res => res.json()).then(d => console.log(d));

//async..............
// function sun(){
//   return new Promise((resolve,reject)=>{
//          setTimeout(() => {
//            const dat = {
//              userName:"sana",
//              userId:123,
//              course:"java",
//            }
//            resolve(dat);
//          }, 5000);
//   })
// }

// //  async function getUserDatsa(){
// //   //  const data =  await sun();
// //   //  console.log(data);
// //   try{
// //     console.log("fetch data.........");
// //       const data =  await sun();
// //      console.log(data);
// //   }catch(err){
// //      console.log(err);
// //   }
// //  }
// //   getUserDatsa();

//cookies**************
// document.cookie="sana = learn";
// document.cookie="sana = learn";

// console.log(document.cookie);
// console.log(document.cookie);

// const nameEl = document.querySelector(".name");
// const valueEl = document.querySelector(".value");
// document.querySelector(".btn").addEventListener("click",()=>{
//     let name = nameEl.value;
//     let value = valueEl.value;

//     document.cookie = `${name} = ${value}`;
// })

// document.querySelector(".btn1").addEventListener("click",()=>{
 
//   alert(document.cookie);
  
// })

//  document.cookie = "firstName = ; expires=sun,2 january 2009 12:00:00 GMR"
