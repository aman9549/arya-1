let arr = [1 , 2 , 3 , 4 , 5 , 6 , 7 , 8];
let arr1 = ["Aman", "karan", "Vishal", "rohan", "Ankit"]

// console.log(arr.at(5));


// console.log(arr.concat(arr1));
// console.log(arr.join(""));
// console.log(arr.push("Vishal"));

// console.log(arr);

// // console.log(arr.pop());

// console.log(arr.shift());
// console.log(arr.unshift("Rohan"));


// let newArr = ["Samsung", "Apple", "Nokia", "Oppo", "Vivo", ["Lenovo", "Mac", "Asus", "HP", "Dell", ["Nike", "Puma", "Addidas", "Reebok", "Campus", ["Pushpa", "RRR", "KGF", "Krish 3", "Et tha tigar"]]]];


// console.log(newArr.reverse());



// --------- HOF (Higher Order Function) --------

/*

1.) MAP
2.) Filter
3.) Reduce


*/


// --------- map --------

// console.log(arr);



// let result = arr.map(function(item){

//     return item * 10

// })


// console.log(result);

// ---------------  Filter Method -----------

// let result = arr.filter(function(item){
//     return item % 2 !== 0;
// })


// console.log(result);


// ------------ Reduce method ------------


console.log(arr);


let result = arr.reduce((acc, curr)=>{

    console.log(`ACC ${acc} + Curr ${curr} = ${acc + curr}`);
    

    return acc + curr;

}, 100);


console.log(result);







