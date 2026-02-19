// implicit conversion
let value = 5 + '3';  // here the string concatenation is happening
console.log(value);
let value1 = 5 - '3';
console.log(value1);
let data = 1+2+'abcd'+1+2;
console.log(data);
let value2=1+2+3+'abcd'+3+5;
console.log(value2);
let data1 = 1+true+2+4;  // true is getting converted into 1
console.log(data1);
console.log(1/0); // not a number

// explicit conversion
let value3= String(1234);  //o/p is not in yellow i.e it is converted into string
console.log(value3);
let a =Boolean("1234");
console.log(a);
let a1 =Boolean("");  
console.log(a1);
let a2 =Number("1234"); //explicitly converted it to a number
console.log(a2);
