let laptop = {
  name: "HP",
  model: "victus",
  generation: "I5",
  color: "Black",
  price: 75000,
};
console.log(laptop);
console.log(laptop.name); //to access any object related data
console.log(laptop["name"]); //another way to access

let employee = {
  name: "David",
};
console.log(employee);
employee.programming = "JavaScript"; //one way to add new property
console.log(employee);
employee["Id"] = 1234; // another way to add new property
console.log(employee);

let tv = {
  name: "Samsung",
  color: "Black",
};
console.log(tv);

let employee1 = {
  name: "John",
  Id: 9019,
};
console.log(Object.keys(employee1)); // to get only keys
console.log(Object.values(employee1)); // to get only values

let person1 = {
  name: "David",
};
let person2 = {
  number: 1234,
  name: "John", // while merging 2 objects if the same property present in both the object then the 2nd one overrides the 1st one
};
let op = Object.assign(person1, person2); // merging two objects
console.log(op);

//Nested objects
let person = {
  name: "David",
  number: "1234",
  address: {
    city: "Bangalore",
    area: "Rajajinagar",
  },
};
console.log(person.address.city);

// Array of objects
let response = [
  {
    brand: "Iphone",
    color: "Black",
  },
  {
    brand: "Samsung",
    color: "Blue",
  },
  {
    brand: "Redmi",
    color: "Red",
  },
  {
    brand: "Iphone",
    color: "blue",
  },
];
// program just to get iphone mobiles only
let op1 = [];
for (let i = 0; i < response.length; i++) {
  // console.log(response[i]);
  if (response[i].brand === "Iphone") {
    op1.push(response[i]);
  }
}
console.log(op1);

