// // ------ Hoisting -----------

// // console.log(a);
// // let a = 20;

// /*

// var a;

// console.log(a);

// a = 20;

// */

// // function app(){
// //     console.log("Hello world");
// // }

// // app();

// const date = new Date();

// console.log(`[0${date.getHours()}-${date.getMinutes()}-${date.getSeconds()}]: ${date.getDate()}:${date.getMonth()}:${date.getFullYear()}`);

// // console.log("HTML");
// // console.log("CSS");
// // console.log("JS");

// // setTimeout(()=>{
// //     console.log("Node.js");
// // },10000);

// // console.log("React.js");

// // function sum(a , b) {
// //     return a + b;
// // }

// // setInterval(()=>{
// //     console.log(sum(10 , 20));
// // },1000)

// // ------ Math ----------

// let num = 20.9;

// // console.log(Math.random() * 1000);
// console.log(Math.floor(num));
// console.log(Math.ceil(num));
// // round
// console.log(Math.round(num));

// console.log(Math.floor(Math.random() * 1000));

// abs , sign , sqrt , pow , trunc

// -------- Callback --------

// function greet(name, cb) {
//   console.log("Hi", name);
//   cb();
// }

// function sayBye() {
//   console.log("Bye bye");
// }

// greet("Aman", sayBye);

// ------- Promise ---------

// const friend = new Promise((res, rej) => {
//   let meet = !true;

//   if (meet) {
//     res("Hey i am here");
//   } else {
//     rej("Sorry i am not coming");
//   }
// });

// friend
//   .then((response) => {
//     console.log(response);
//   })
//   .catch((err) => {
//     console.log(err);
//   })
//   .finally(() => {
//     console.log("You r my friend");
//   });


// ---------------------------------

// 3 , 5 , 8 ("Here is your treat")

// rest ("Sorry")


let number = new Promise((res , rej)=>{

    let token = Math.floor(Math.random() * 10);

    console.log(token);
    if(token === 3 || token === 5 || token === 8){
        res("Here is your treat")
    }else{
        rej("Sorrry...")
    }

});

number
.then((response)=>{
    console.log(response);
})
.catch((error)=>{
    console.log(error);  
})
.finally(()=>{
    console.log("Always run...");
    
})