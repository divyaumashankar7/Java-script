// let first = "Virat";
// let last = "Kohli";
// let name = first + " " + last; //string concatination
// console.log(name);
// // String methods
// console.log(first.length);
// console.log(first.repeat(5));

// write a js program to display some pattern
// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let sym = "*";
//   console.log(sym.repeat(i));
// }

let n = 5;
for (let i = 1; i <= n; i++) {
  let sym = "*";
  console.log(" ".repeat(n - i) + sym.repeat(i));
}
