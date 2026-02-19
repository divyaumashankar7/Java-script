// let str='I an in Bangalore        ';
// console.log(str.length);
// let str='I am in Bangalore        ';
// console.log(str.trim().length);
// let str = "I__am_in Bangalore";
// console.log(str.split("__"));
// let str1 = "I am in Bangalore";
// console.log(str1.split("").join(""));

// let city = "Bangalore";
// console.log(city.toLocaleLowerCase());
// console.log(city.toLocaleUpperCase());

// let state="Karnataka";
// console.log(state.concat(city));
// console.log(state.concat(' ',city));
// console.log(state+' '+city);

let str = "I am in Bangalore";
// console.log(str.includes("Am"));
// console.log(str.search('the'));  //returns -ve value as it is not present
// console.log(str.search("Bangalore"));

// write a js program to calculate the occurance of letter 'a'
console.log(str.split(""));
let count = 0;
for (let i = 0; i <= str.length; i++) {
  if (str[i] === "a") {
    count++;
  }
}
console.log(count);

// find the largest word in the string
let final = " ";
let temp = str.split(" ");
for (let i = 0; i < temp.length; i++) {
  if (temp[i].length > final.length) {
    final = temp[i];
  }
}
console.log(final);
