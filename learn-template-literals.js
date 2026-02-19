let name = "David";
let op = "Hello I am" + " " + name;
// console.log(op);
console.log(`Hello I am --------------
    ----------------
    ----------      ${name}`); // one more way to add variable to the string

// for ......in loop used for objects
let obj = {
    name:"John",
    Id:"1234",
}
for(let key in obj){
    console.log(`key:${key}`);
    console.log(key);
    console.log(obj[key]);
}

// for....of loop
let arr=['1','2','3','4'];
for(let value of arr){
    console.log(value);
}
 
let city="Bangalore";
for(let char of city){
    console.log(char);
}