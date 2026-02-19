// switch example 1
let mobile = "redmi";
switch (mobile) {
  case "iphone":
    console.log("Display only iphone");
    break;
  case "samsung":
    console.log("display only Samsung");
    break;
  default:
    console.log("Display all mobile");
}
// switch example two
let score = 80;
switch (true) {
  case score >= 80:
    console.log("scored distinction");
    break;
  case score > 60:
    console.log("scored first class");
    break;
  case score > 40:
    console.log("scored second class");
    break;
  default:
    console.log("failed");
}
