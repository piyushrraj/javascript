// console.log("hello world");
// console.log(1+2);
// let a=5;
// let b =10;
// console.log(`your pay ${a+b}`);
// let age=18;
// console.log(age<18);
// console.log("traffic rules");
// let a="green";
// if(a=="red"){
//     console.log(`${a} light u have to stop`);
// }
// if(a=="yellow"){
//     console.log(`${a} light get ready to go`);
// }
// if(a=="green"){
//     console.log(`${a} light u can go`);
// }

// let size="XL";
// if(size==="XL"){
//     console.log("price is Rs 250");
// }else if(size==="L"){
//     console.log("price is Rs200");
// }else if(size==="M"){
//     console.log("price is Rs 100");

// }else{
//     console.log("price is Rs 50");
// }

// let gd = "abcde";
// if(gd[0]=='a'&&gd.length>3){
//     console.log("good");
// }else{
//     console.log("not good");
// }

// let day="1";
// switch(day){
//     case "1":
//         console.log("Monday");
//         break;
//     case "2":
//         console.log("tuesday");
//         break;
//     case "3":
//         console.log("wednesday");
//         break;
//     case "4":
//         console.log("thrusday");
//         break;
//     default:
//         console.log("invalid day");


// }

//alert
// alert("this is a simple alert!")
// //error
// console.error("this is an error msg");
// //warning 
// console.warn("this is a warning msg");
// // promt
// prompt("enter your name");

// let firstName = prompt("enter your first name : ");
// let lastName = prompt("enter your last name");
// console.log(`welcome ${firstName} ${lastName}`);


//string methods
//trim
// let str="   hell o  ";
// console.log(str.trim());
// let str="   hello  ";
// console.log(str.trim());
// console.log(str);

//upperlower // lowerCase
// let str="Piyush Raj";
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());
// console.log(str.indexOf("Raj"));
// let nme= "   kak ju   ";
// console.log(nme.trim().toUpperCase());

// let str = "My name is piyush";
// console.log(str.slice(4));
// console.log(str.slice(4,9));
// console.log(str.replace("My","your"));
// console.log(str.repeat(3));

// let msg = "help";
// console.log(msg.trim().toUpperCase());

// let nam="ApnaCollege";
// let newna=nam.slice(4);
// console.log(newna.replace('l','t'));

//Arrays
// let student=["abc","ads","gfhjd"];
// console.log(student);

//1.
// let a = prompt("enter the variable number");
// if(a%10===0){
//     console.log("good number");
// }else{
//     console.log("Bad number");
// }

//2.
// let age = prompt("Enter age");
// let name=prompt("Enter name");
// alert(`${name} is ${age} years old`);

//3.
// let number=prompt("enter the number 1 to 4");
// switch(number){
//     case "1":
//         console.log("Jan, Feb, March");
//         break;
//     case "2":
//         console.log("april, May, June");
//         break;
//     case "3":
//         console.log("july, August, September");
//         break;
//     case "4":
//         console.log("october, November, December");
//         break;
//     default:
//         console.log("Invalid number");
// }

//4.
// let str = prompt("Enter the name");
// if((str[0]=='a'||str[0]=='A')&&str.length>5){
//     console.log("golden string");
// }else{
//     console.log("not golden string");
// }

//5.
// let a =Number(prompt("enter the first number"));
// let b=Number(prompt("enter the second number"));
// let c = Number(prompt("enter the 3rd number"));
// if(a>b && a>c){
//     console.log(`${a} is largest number`);
// }else if(b>c){
//     console.log(`${b} is largest`);
// }else{
//     console.log(`${c} is largest`)
// }

//6.
// let a = Number(prompt("Enter the first number"));
// let b = Number(prompt("Enter the second number"));
// if(a%10===b%10){
//     console.log("same last digit");
// }else{
//     console.log("diff last digit number");
// }

//Arrays methods
// let cars=["audi","bmw", "xuv", "maruti"];
// let primary=['blue','red'];
// console.log(cars.push("abc"));
// console.log(cars.shift());
// console.log(cars.unshift("fdggjjj"));
// console.log(cars.pop());
// let all =cars.concat(primary);
// console.log(cars.reverse());


// let colors=["red", "yellow", "blue", "orange","pink", "white"];
// console.log(colors.splice(4));
// console.log(colors.splice(0,1));
// console.log(colors.splice(0,1,"black","blue"))
// console.log(colors.sort());

// for(let i =1;i<=5;i++){
//     console.log(i);
// }
//odd number
// for(let i =1;i<=15;i++){
//     if(i%2!=0){
//         console.log(i);
//     }
// }

// //even number
// for(let i =2; i<=10;i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }

// for(let i =1; ;i++){
//     console.log(i);
// }

// for(let i=1;i<=10;i++){
//     console.log(5*i);
// }

// for(let i =1; i<=3;i++){
//     for(let j =1;j<=3;j++){
//         console.log(j);
//     }
// }


// guess game
// let myfav="red";
// let guess=prompt("my fav color");
// let attempt=1;
// while((guess!=myfav)&&(attempt>0)){
//     if(guess == "quit"){
//         console.log("you quit");
//         break;
//     }
//     guess=prompt(`try again wrong answer,only ${attempt}attempt left`);
//     attempt--;
// }
// if(guess==myfav){
//     console.log("good job u made it");
// }else{
//     console.log("u are very bad in this game ");
// }

//for of

// let fruits=["mango","apple", "banana", "orange", "litchi"];
// for(fruit of fruits){
//     console.log(fruit);
// }
// for(char of "apnacollege"){
//     console.log(char);
// }

//objects literals
// const student = {
//     name:"piyush",
//     age: 21,
//     marks: 95
// };
// const item = {
//     price:100.99,
//     discount:50,
//     colors: ["red","black"]
// };

//objects of objects
// classInfo={
//     aman:{
//         marks:40,
//         city:"pune"
//     },
//     ram :{
//         marks:30,
//         city:"delhi"
//     },
//     mohan:{
//         marks:50,
//         city:"patna"
//     }
// };
//1.
// let arr=[1, 2, 3, 4, 5, 6, 2, 3];
// for(let i =0; i<arr.length;i++){
//     if(arr[i]==2){
//         arr.splice(i,1);
//     }
// }
// console.log(arr);

// //2.
// let numb=287152;
// let count=0;

// let copy=numb;
// while(copy>0){
//     copy=Math.floor(copy/10);
//     count++;
// }
// console.log(count);

// //3.
// let num=287152;
// let sum=0;
// let cop=numb;
// while(cop>0){
//     digit=cop%10;
//     sum+=digit;
//     cop=Math.floor(cop/10);
// }
// console.log(sum);

//4.
// let input = prompt("enter the number for which you want to find factorial");
// let fac=1;
// for(let i =1;i<=input;i++){
//     fac*=i;
// }
// console.log(fac);

//5.
// let arr=[1, 2, 3, 4, 9, 6, 2, 3];
// let largest=0;
// for(let i =0; i<arr.length;i++){
//     if(arr[i]>largest){
//         largest=arr[i];
//     }
// }
// console.log(largest);

// random number
// let num= (Math.floor(Math.random()*10)+1)*10;
// console.log(num);
//1.
// let num = (Math.floor(Math.random()*6)+1);
// console.log(num);

//2.
// car={
//     name:"toyta",
//     mode:"toyta300",
//     color:"red"

// };

// //
// person={
//     name:"piyush",
//     age:"20",
//     city:"biharsharif"
// };

// function rollDice(){
//     let rand = Math.floor(Math.random()*6)+1;
//     console.log(rand);
// }
// rollDice();

//table
// function printTable(n){
//     for(let i =n;i<=n*10;i+=n){
//         console.log(i);
//     }
// }

//sum
// function sumUp(n){
//     let sum=0;
//     for(let i=1;i<=n;i++){
//         sum+=i;
//     }
//     return sum;
// }

//concatenation of all string
// let str=["hi","hello","bye","!"];
// function concat(str){
//     let result;
//     for(let i =0; i<str.length;i++){
//         result+=str[i];
//     }
//     return result;
// }


//this keyword
// const student={
//     name:"shradha",
//     age: 23,
//     eng:96,
//     math: 93,
//     phy: 97,
//     getAvg(){
//         console.log(this);
//         let avg=(this.eng+this.math+this.phy)/3;
//         console.log(`${this.name} got avg marks=${avg}`);
//     }
// }

// function getAvg(){
//     console.log(this);
// }

//try and catch
// console.log("hello");
// //let a =5
// try{
//     console.log(a);
// }catch(err){
//     console.log("caught an error");
//     console.log(err);
// }
// console.log("hello2");

//arrow function
// const sum =(a,b)=>{
//     console.log(a+b);
// };

// const cube=(n)=>{
//     return n*n*n;
// };

// //implict function on arrow function
// const mul=(a,b)=> a*b;

//set timeout
// console.log("hi there");
// setTimeout(()=>{
//     console.log("apna college");
// },4000)
// console.log("welcome to");

//set interval
// let id= setInterval(()=>{
//     console.log("apna college");
// },2000)
// console.log(id);

// let id2= setInterval(()=>{
//     console.log("hello college");
// },3000)
// console.log(id2);

// //to stop use 
// clearInterval(id);

// const student={
//     name: "piyush",
//     marks:59,
//     prop:this,//global scope
//     getName: function(){
//         console.log(this);
//         return this.name;
//     },
//     getMarks: ()=>{
//         console.log(this); //parent's scope
//         return this.marks;
//     },
//     getInfo1: function(){
//         setTimeout(()=>{
//             console.log(this);//student
//         },2000);
//     },
//     getInfo2:function(){
//         setTimeout(function(){
//             console.log(this);//window
//         },2000);
//     },
// };

//ques
// const square=(n)=>n*n;
// console.log(square(4));

// let id=setInterval(()=>{
//     console.log("hello world")
// },2000);
// setTimeout(()=>{
//     clearInterval(id);
//     console.log("clear interval run")
// },10000);

//for each
// let arr = [1, 2, 3, 4, 5];

// arr.forEach(function(el){
//     console.log(el);
// });
// arr.forEach((el)=>{
//     console.log(el);
// });

// let print=function(el){
//     console.log(el);
// };
// arr.forEach(print);

//use in object
// let arr=[{
//     name:"piyush",
//     marks: 95,
// },
// {
//     name: "ram",
//     marks:93,
// },
// {
//     name:"aman",
//     marks:80
// }];
// //map
// let gpa = arr.map((el)=>{
//     return el.marks/10;
// });
// arr.forEach((student)=>{
//     console.log(student.marks);
// });

//filter 
// let nums =[1, 2, 3, 4, 7, 8, 2, 9, 10, 12, 11];
// let ans = nums.filter((el)=>{
//     return el%2!=0;
// });

//reduce
// let nums=[1, 2, 3, 4, 5];
// let ans=nums.reduce((res,el)=>(res*el));
// console.log(ans);

//max num
// let nums=[1, 2, 3, 4, 5, 6, 7, 8];
// let result=nums.reduce((max,el)=>{
//     if(el>max){
//         return el;
//     }else{
//         return max; 
//     }
// })

//default function
// function sum(a,b=2){
//     return a+b;
// }

//spread
// let arr=[4, 2, 3, 7];
// console.log(Math.min(...arr));
// console.log(...arr);

// let arr=[1,2,3,4,5];
// let newArr=[...arr];
// console.log(newArr);
// //arrays literals

// let chars=[..."hello"];
// console.log(chars);

//object literals
// const data={
//     email:"abc@gmail.com",
//     pass:"hello",
// };
// const datacopy={...data,id:123, country:"india"};

// let arr=[1, 2, 3, 4, 5];//val
// let obj1={...arr};
// let obje2={..."hello"};

//Rest
// function sum(...args){
//     for(let i =0; i<args.length;i++){
//         console.log("you gave us:", args[i]);
//     }
// }
//practice ques
// let para1=document.createElement("p");
// para1.innerText="hello";
// document.querySelector('body').append(para1);
// para1.classList.add("red");

// let h3=document.createElement("h3");
// h3.innerText="I am blue h3!";
// document.querySelector('body').append(h3);
// h3.classList.add("blue");

// let div=document.createElement("div");
// let h1=document.createElement("h1");
// let para2=document.createElement("p");
// h1.innerText="i amm div";
// para2.innerText="ME too";
// div.append(h1);
// div.append(para2);
// document.querySelector('body').append(div);
// div.classList.add("col");

//1
// let bottom = document.createElement("button");
// let input=document.createElement("input");
// bottom.innerText="click me";
// document.querySelector("body").append(input);
// document.querySelector("body").append(bottom);
// //2
// bottom.setAttribute("id","btn");
// input.setAttribute("placeholder","username");
// //3
// let btn=document.querySelector("#btn");
// btn.classList.add("colo")
// //4
// let h1= document.createElement("h1");
// h1.innerText="DOM Practice";
// h1.classList.add("Dom");
// document.querySelector("body").append(h1);
// //5
// let para3=document.createElement("p");
// para3.innerHTML="Apna College <b>delta</b>";
// document.querySelector("body").append(para3);


// let btns = document.querySelectorAll("button");
// // console.dir(btns);
// function sayHello(){
//     alert("Hello");
// }
// function sayName(){
//     alert("uuuuu");
// }

// for(btn of btns){
//     //btn.onclick=sayHello;
//     // btn.onclick=sayName;
// //event listener
//     btn.addEventListener("click",sayHello);
//     btn.addEventListener("click",sayName);
// }


// btn.onmouseenter = function() {
//     console.log("you enterd in the range");
// };

//event using mutiliple element 
// let p=document.querySelector("p");
// p.addEventListener("click", function(){
//     console.log("para was clicked")
// });
// let box=document.querySelector("div");
// box.addEventListener("mouseenter", function(){
//     console.log("para was clicked")
// });

// let btn=document.querySelector("button");
// let h3=document.querySelector("h3");
// let h1=document.querySelector("h1");

// function changecolor(){
//     console.dir(this.innerText);
//     this.style.backgroundColor="blue";
// }

// btn.addEventListener("click",changecolor);
// h3.addEventListener("click",changecolor);

//event bubbling
// let div=document.querySelector("div");
// let ul= document.querySelector("ul");
// let lis=document.querySelectorAll("li");
// div.addEventListener("click",function(){
//     console.log("div was clicked");
// });

// ul.addEventListener("click",function(event){
//     event.stopPropagation();
//     console.log("ul was clicked");
// });

// for(li of lis){
//     li.addEventListener("click", function(event){
//         event.stopPropagation();
//         console.log("li was clicked");
//     });
// }

//keyboard Events

// let inp = document.querySelector("input");
// inp.addEventListener("keydown", function (event) {
//     // console.log(event);
//     // console.log("code=",event.code);
//     // console.log("key=",event.key);
//     // console.log("key was passed");

//     //activity 
//     console.log("code", event.code); //ArrowUp(U), ArrowDown(D), ArrowLeft(L), ArrowRighte

//     if (event.code == "KeyU") {
//         console.log("character moves up");
//     } else if (event.code == "KeyD") {
//         console.log("character moves down");
//     } else if (event.code == "KeyL") {
//         console.log("character moves left");
//     } else if (event.code = "KeyR") {
//         console.log("character moves right");
//     }
// })

// inp.addEventListener("keyup",function(){
//     console.log("key was released")
// });

// let form = document.querySelector("form");
// form.addEventListener("submit",function(){
//     alert("form submitted");
// })

// function one(){
//     return 1;
// }

// function two(){
//     return one()+one();
// }
// function three(){
//     let ans=two()+one();
//     console.log(ans);
// }

//callbacks nesting->callback hell
// h1 = document.querySelector("h1");
// function changeColor(color, delay, nextColorChange) {
//     setTimeout(() => {
//         h1.style.color = color;
//         if (nextColorChange) nextColorChange();
//     }, delay);

// }



// changeColor("red", 1000, () => {
//     changeColor("orange", 1000, () => {
//         changeColor("green", 1000, () => {
//             changeColor("blue", 1000);
//         });
//     });
// });

//by using aysync and await function
// h1=document.querySelector("h1");
// function changeColor(color,delay){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             h1.style.color=color;
//             console.log(`color changed to ${color}!`);
//             resolve("color changed!");
//         },delay);
//     });
// }
// async function demo(){
//     await changeColor("red",1000);
//     await changeColor("orange",1000);
//     await changeColor("green",1000);
//     await changeColor("blue",1000);
// }

//promises callback hell example

// function savetoDb(data, success, failure) {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if (internetSpeed > 4) {
//         success();
//     } else {
//         failure();
//     }
// }

// savetoDb(
//     "apna college",
//     () => {
//         console.log("success:your data was saved");
//         savetoDb(
//             "hello world",
//             () => {
//                 console.log("success2: data saved");
//                 savetoDb(
//                     "piyush",
//                     () => {
//                         console.log("success3: data3 saved");
//                     },
//                     () => {
//                         console.log("failure3:weak connection");
//                     }
//                 );
//             },
//             () => {
//                 console.log("failure2: weak connection");
//             }
//         );
//     },
//     () => {
//         console.log("failure: weak connection. data not saved");
//     }
// );

//resolved by promise object
// function savetoDb(data){
//     return new Promise((resolve,reject)=>{
//         let internetSpeed=Math.floor(Math.random()*10)+1;
//         if(internetSpeed>4){
//             resolve("suceess : data was saved");
//         }else{
//             reject("failure: weak connection");
//         }
//     });
// }
// let request = savetoDb("apna college");
// request
// .then(()=>{
//     console.log("promise was resolve");
//     console.log(request);

// })
// .catch(()=>{
//     console.log("promise was rejected");
//     console.log(request);
// });

// function savetoDb(data){
//     return new Promise((resolve,reject)=>{
//         let internetSpeed=Math.floor(Math.random()*10)+1;
//         if(internetSpeed>4){
//             resolve("suceess : data was saved");
//         }else{
//             reject("failure: weak connection");
//         }
//     });
// }
// savetoDb("apna college")
//     .then((result)=>{
//         console.log("data1 saved");
//         console.log("result of promise: ");
//         return savetoDb("helloworld");
//     })
//     .then((result)=>{
//         console.log("data2 saved");
//         console.log("result of promise: ", result);
//         return savetoDb("shradha");
//     })
//     .then((result)=>{
//         console.log("data3 saved");
//         console.log("result of promise: ", result);
//     })
//     .catch((error)=>{
//         console.log("promise was rejected");
//         console.log("error of promise: ", error);
//     });

// async function greet(){
//     // throw "404 page not found";
//     return "hello!";
// }

// greet()
//     .then((result)=>{
//         console.log("promise was  resolved");
//         console.log("result was:",result);
//     })
//     .catch((err)=>{
//         console.log("promise was rejected was err: ",err);
//     });
//     let demo=async()=>{
//         return 5;
//     }

//use of await function in async function :- 
// function getNum() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let num = Math.floor(Math.random() * 10) + 1;
//             console.log(num);
//             resolve();
//         }, 1000);
//     });
// }
// async function demo() {
//     await getNum(); // await is use to print not all the number simuntanously first run this then next function
//     await getNum();
//     await getNum();
//     await getNum();
//     await getNum();
//     getNum();
// }

//handlind rejection with await keyword using try and catch
// h1=document.querySelector("h1");
// function changeColor(color,delay){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             let num = Math.floor(Math.random()*5)+1;
//             if(num>3){
//                 reject("promise rejected");
//             }
//             h1.style.color=color;
//             console.log(`color changed to ${color}!`);
//             resolve("color changed!");
//         },delay);
//     });
// }
// async function demo(){
//     try{
//         await changeColor("red",1000);
//         await changeColor("orange",1000);
//         await changeColor("green",1000);
//         await changeColor("blue",1000);
//     } catch(err){
//         console.log("error caught");
//         console.log(err);
//     }
    
// }

// first url request using js
// let url = "https://catfact.ninja/fact";
// fetch(url)
//     // .then((res)=>{
//     //     console.log(res);
//     // })
//     .then((res)=>{
//         return res.json();
//     })
//     .then((data)=>{
//         console.log("data1 = ", data.fact);
//         return fetch(url);
//     })
//     .then((res)=>{
//         return res.json();
//     })
//     .then((data2)=>{
//         console.log("data2 = ", data2.fact);
//         return fetch(url);
//     })
//     .catch((err)=>{
//         console.log("ERROR - ",err);
//     });
// let url = "https://catfact.ninja/fact";
// async function getFacts(){
//     try {
//         let res= await fetch(url);
//         let data= await res.json();
//         console.log(data.fact);
//         let res2= await fetch(url);
//         let data2= await res2.json();
//         console.log(data2.fact); 

//     }catch(e){
//         console.log("error - ", e);
//     }
//     console.log("bye");
// }

//axios 
// let btn = document.querySelector("#catBtn");
// let btn2= document.querySelector("#dogBtn");
// let url = "https://catfact.ninja/fact";
// let url2="https://dog.ceo/api/breeds/image/random"
// catBtn.addEventListener("click", async () => {
//     let fact = await getFacts();
//     let p = document.querySelector("#result");
//     p.innerText = fact;
// });

// dogBtn.addEventListener("click", async () => {
//     let imgUrl = await getImage();
//     if (imgUrl) {
//         let img = document.querySelector("#dogImage");
//         img.src = imgUrl;
//     }
// });
// async function getFacts(){
//     try {
//         let res= await axios.get(url);
//         return res.data.fact;
//     }catch(e){
//         console.log("ERROR - ",e);
//         return "NO FACT FOUND";
//     }
// }

// async function getImage(){
//     try {
//         let res = await axios.get(url2);
//         return res.data.message; 
//     } catch (e) {
//         console.log("ERROR - ", e);
//         return null;
//     }
// }

// sending header with api request

// const url = "https://icanhazdadjoke.com/";
// async function getJokes(){
//     try{
//         const config = {headers:{ Accept: "application/json"}};
//         let res= await axios.get(url,config);
//         console.log(res.data);
//     } catch(err){
//         console.log(err);
//     }
// }

