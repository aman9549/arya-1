//  ------------ Conditional Statement ---------

// if , else , else if , switch , break;



//  -------- if --------

// if(condition){
//     console.log("Condition is true");
// }

//  -------- else --------

// if(condition){
//     console.log("Condition is true");
// }else{
//     console.log("Condition is false");
// }

//  -------- else if --------

// let condition1 = true;
// let condition2 = false;

// if(condition2){
//     console.log("Statement1 is true");
// }else if(!condition1){
//     console.log("Statement2 is true");
// }else{
//     console.log("Both the statements are false"); 
// }

// ---------- Task --------

/*

60% and above	First Division
45% – 59%	Second Division
33% – 44%	Third Division
Below 33%	Fail

*/


// let ouput = prompt("Enter Your percentage");

// ----------------- Switch Case ----------------

let day = Number(prompt("number"));

console.log(typeof day);


switch(day){
    case  1 :
    console.log("Day 1");
    break;
    case  2 :
    console.log("Day 2");
    break;
    case  3 :
    console.log("Day 3");
    break;
    case  4 :
    console.log("Day 4");
    break;
    default:
    console.log("This is a default one");   
}




