// Assignment 1
// Q1

/*
let x = "123";

let y = Number(x) + 7;

console.log(y);
*/

// Q2

/*
let x = 0;

if(!x){
    console.log("Invalid");
}
else{
    console.log("Valid");
}
*/

// Q3

/*
for (let i = 1; i <= 10; i++){

    if(i % 2 == 0){
        continue;
    }

    console.log(i);
}
*/

// Q4

/*
let old_array = [ 1, 2, 3, 4, 5 ];

function isodd(x){
    return x % 2 == 1;
}

let new_array = old_array.filter(isodd);

console.log(new_array);
*/

// Q5

/*
function mergearr(arr1, arr2){
    let merge = [...arr1, ...arr2];
    return merge;
}

let nums123 = [ 1, 2, 3 ];
let nums456 = [ 4, 5, 6 ];

let allnums = mergearr(nums123, nums456);

console.log(allnums);
*/

// Q6

/*
function day_of_the_week(x){
    switch(x){
        case 1:
            return "Sunday";
        case 2:
            return "Monday";
        case 3:
            return "Tuesday";
        case 4:
            return "Wednesday";
        case 5:
            return "Thursday";
        case 6:
            return "Friday";
        case 7:
            return "Saturday";
        default:
            return "Not a day of the week.";
    }
}

let x = 1;

console.log(day_of_the_week(x));
*/

// Q7

/*
let array = [ "a", "ab", "abc" ];

let array_sizes = array.map(x => x.length);

console.log(array_sizes);
*/

// Q8
/*
let x = 1;

function is_div_3_5(x){
    return x % 3 == 0 && x % 5 == 0;
}

if(is_div_3_5(x)){
    console.log("Divisible by both")
}
else{
    console.log("Not Divisible")
}
*/

// Q9

/*
const square = (x) => x*x;

console.log(square (5));
*/

// Q10

/*
const person = {name: 'John', age: 25}

const {name, age} = person;

console.log(name + " is " + age + " years old.")

*/

// Q11

/*
function sum(...args){
    let sum = 0;
    for(let i = 0; i < args.length; i++){
        sum += args[i];
    }
    return sum;
}

console.log(sum( 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ));
*/

// Q12

/*
let Success = new Promise((resolve, reject) => {

    const func_Successful = true;

    setTimeout(()=>{

        if(func_Successful){ 
            resolve("Success!")
        }
        else{
            reject("Unsuccessful :(")
        }

    }, 3000)
    
})


Success.then((message) => {console.log(message)}).catch((message) => {console.log(message)})

*/

// Q13

/*
function max(arr){
    let max = arr[0];

    for(let i = 1; i < arr.length; i++){
        if(max < arr[i]){
            max = arr[i];
        }
    }
    return max;
}

console.log(max( [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ] ));

*/

// Q14

/*

function keys(obj){
    return Object.keys(obj);
}

const person  = {
    Name: "Jhon",
    Age: 30,
}

console.log(keys(person));

*/

// Q15

/*
function split_into_arr(string){
    let words = string.split(' ');
    return words
}

console.log(split_into_arr("The quick brown fox jumps over the lazy dog."));

*/


// part 2 Essay questions:

// Q1: the for loop allows you to iterate over any thing you can specify the intializition, condition and increment you would use it if you wanted to loop an amount of times like for example printing every number from 1 to 100 the foreach is a method its used to loop through arrays for every single element of the array the code will be excecuted you use this to iterate over an array
// Q2: hoisting in js moves variables and function declerations to the top of their scope allowing them to be used before they are declared 
// EX:
/*

hello_world();

function hello_world() {
  console.log("Hello World!");
}
*/

// tdz is the part of the code beteen the start of the block and the initialization of the variable this happens with let and const where if you try to use the variable it wont be able to access their value 
// EX: 

/*
console.log(age);
let age = 23;
*/

// Q3: the main difference is that "==" will convert the operands into a commen datatype and then compares their value so 0 == false but "===" is strict if they are different datatypes it will say they are unequal so 0 is not === to false 
// Q4: the try-catch blocks help with exceptions wich are runtime errors without stoping the entire programs execution the try bloc contains the code that js will try to run if it works then the catch block is skipped if it dosnt then an error is thrown. the catch block recieves one argument wich is related to the error like a message or a name this is where you write to handle the error such as a message to warn abt the exception try-catch is important in async JavaScript because it catches errors from rejected Promises preventing unhandled rejections that can crash or break the application and allowing controlled error handling.
// Q5: in type conversion you the programmer change the data type manually and you clearly meant to change the type 
// EX:
//Number(123)
// type coercion is automatically done by the programming language it happens when different types are used together in an expression.
// Ex:
// "5" + 5;