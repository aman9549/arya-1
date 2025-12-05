// //   --------- clousers ---------

// function outer() {
//   let count = 0;

//   function inner() {
//     count++;
//     console.log(count);
//   }

//   return inner;
// }

// let result = outer();

// result();

// async function fetchAPI(){

//     let URL = "https://fakestoreapi.com/products";
//     let data = await fetch(URL);
//     let response = await data.json();

//     console.log(response);
// }

// fetchAPI();

// ------- spread Operator / Rest Operator -----------

let arr1 = [1, 2, 3, 4, 5];
let arr2 = [6, 7, 8, 9, 10];

// console.log([...arr1 , ...arr2]);

// function sum(a , b , c ,d){

//     return a + b + c + d;

// }

// console.log(sum(...arr1));

function add(...num) {
  const result = num.reduce((acc, curr) => {
    return acc + curr;
  }, 0);

  return result;
}

console.log(add(...arr1));
