// // alert("Hello world-3")

// // ----------- Variables -------------

// // a = 30;

// // console.log(a);
// // console.log(a);
// // console.log(a);
// // console.log(a);
// // console.log(a);
// // console.log(a);

// // ------------- Declarating key words ------------

// // ------- var --------- 
// var a = 20;
// // var a = 21; // redeclaration ✅
// // a = 21; // update ✅

// console.log(a);

// // ------- let --------- 
// let b = 30;
// //let b = 31; // redeclaration ❌
// // b = 31; // update ✅
// console.log(b);

// // ------- const --------- 
// const c = 40;
// // const c = 41; // redeclaration ❌
// // c = 41; // update ❌
// console.log(c);


// // Single line comment

// /* 

// Multiline comment

// */


//  ----------- data types ---------

// 1.) Primitive
// 2.) Non - Primitive

// --------- Primitive ------------------

/*

1.) String
2.) Number
3.) Boolean
4.) undefined
5.) null
6.) Symbol
7.) bigInt

*/

// ----------------- Non Primitive --------

/*

1.) Object
2.) Array
3.) Function

*/

// ---------- string -------

// let name = "Aman";
// console.log(typeof name , name);

// // -------- Number ---------

// let number = 1234;
// console.log(typeof number , number);

// // --------- Boolean --------

// let bool = false;
// console.log( typeof bool , bool);

// ---------- undefiend --------

// undefined , not defiend

// let un = undefined;
// console.log(typeof un, un);

// let xyz;
// console.log(xyz);


// -------- null ---------

// let nu = null;
// console.log(typeof nu, nu);

// Symbol

// let sym = Symbol("Aman");
// console.log(typeof sym, sym);


// ----------- bigint ------------

// let big = 12345653212345234n;
// console.log(typeof big , big);



// ------------------- Non Primitive ------------

// ----------- Object -------

// let obj = {
//     name:"Aman",
//     age:27
// }

// console.log(obj.age);

// ---------- Array ---------

// let arr = ["Aman", 1 , 3  , 4 , "Karan"];

// console.log(arr);

// -------- Function ---------

// function app(){

//     console.log("Hello world");
    
// }


// app(); // invoke / call



// ----------- Operators -------------

/*

Types of Operators

1.) Arithmatic Operator
2.) Assignment
3.) Comparison
4.) Logical
5.) Ternary operator

*/

// let a = 30;
// let b = 20;

// console.log(a + b); 
// console.log(a - b); 
// console.log(a * b); 
// console.log(a / b); 
// console.log(a % b);
// console.log(3 ** 3);
// console.log(a++); // post increment
// console.log(++a); // post increment
// console.log(a);

// ------------- Comparision -----------


// let a = 30;
// let b = 30;

// console.log(a > b);
// console.log(a < b);
// console.log(a == b);
// console.log(a === b);
// console.log(a >= b);
// console.log(a <= b);


// ---------------- Assignment Operator -------

// let a = 20;
// let b = 30;

// console.log(b  a); // b = b + 30; // b = 30 + 30; ==> 60;

// --------------- Logical Operator ----------------

// 1.)  (OR) ||
// 2.) (AND) &&
// 3.) (NOT) !


// let condition1 = true;
// let condition2 = false;

// // OR ( || )
// console.log(condition1 || condition2); // true
// console.log(condition2 || condition1); // true
// console.log(condition1 || condition1); // true
// console.log(condition2 || condition2); // false


// console.log("-----------------");

// // AND ( && ) 

// console.log(condition1 && condition2); // false
// console.log(condition2 && condition1); // false
// console.log(condition1 && condition1); // true
// console.log(condition2 && condition2); // false

// // console.log(condition1 & condition2);


// console.log("---------");

// console.log(!true);


// let condition1 = 20 < 30;
// let condition2 = 40 > 50;

// console.log(!((condition1 || condition2) && (condition2 || false)));

















