// let arr=['India', 'SriLanka'];
// console.log(arr);
// arr.push('Australia');
// console.log(arr);
// arr.pop();
// console.log(arr);
// arr.unshift('Zimbambwe');
// console.log(arr);
// arr.shift();
// console.log(arr);

// let arr1 = ['a','z','e','b','h'];
// console.log(arr1);
// console.log(arr1.sort());
// console.log(arr1.sort().reverse());
// console.log(arr1.join(""));

// write a js program which accepts input arr =[1,2,3,4,5,6]; final=7; output = [[0,5],[1,4][2,3]]
// let arr = [1,2,3,4,5,6];
// let final=7;
// for(i=0;i<=arr.length;i++){
//     for(j=0;j<=arr.length;j++){
//          if(arr[i]+arr[j] ===7){
//             arr.push([i,j]);
//          }

//     }

// }
// console.log(arr);

// let op=[];
// let arr= [1,2,3,4,5,6];
// let final =7;
// for(let i=0;i<arr.length;i++){
//     for(j=0;j<arr.length;j++){
//         if(arr[i]+arr[j]===final){
//             op.push([i,j]);
//         }
//     }
// }
// console.log("ouput is:",op);

// Write a js program to to find out whether ur input string is palindrome

let str = "madam";
let temp1 = str.split("").reverse().join("");
if (str === temp1) {
  console.log("its a palindrome");
} else {
  console.log("its not a palindrome");
}
