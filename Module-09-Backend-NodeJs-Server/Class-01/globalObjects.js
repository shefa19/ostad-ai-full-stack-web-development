console.log("Hello Node.js Server");
console.log(__dirname);
console.log(__filename);
console.error("This is an error message");
console.warn("This is a warning message");
console.table({ name: "John", age: 30, city: "New York" });

setTimeout(() => {
  console.log("Timeout completed");
}, 2000);

/* setInterval(() => {
  console.log("Interval running every second");
}, 1000); */

console.log(process.argv);

global.myName = "Shefaul Islam";

console.log(myName);
