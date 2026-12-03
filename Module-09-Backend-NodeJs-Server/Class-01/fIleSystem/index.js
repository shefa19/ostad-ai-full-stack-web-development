const fs = require("fs");

/* synchronous version
=================== */

//! write a file
// fs.writeFileSync("hello.txt", "Hello, Node.js!");

//! read a file
/* let data = fs.readFileSync("hello.txt", "utf-8");
console.log(data); */

//! append a file
// fs.appendFileSync("hello.txt", "\nThis is new text");

//! delete a file
// fs.unlinkSync("hello.txt");

//! create a folder
// fs.mkdirSync("newFolder");

//! delete a folder
// fs.rmdirSync("newFolder");

/* asynchronous version
=================== */

//! write a file
/* fs.writeFile("hello.txt", "Hello, Node.js!", (err) => {
  console.log(err);
}); */

//! read a file
/* fs.readFile("hello.txt", "utf-8", (err, data) => {
  console.log(err);
  console.log(data);
}); */

//! append a file
/* fs.appendFile("hello.txt", "\nThis is new text", (err) => {
  console.log(err);
}); */

//! delete a file
/* fs.unlink("hello.txt", (err) => {
  console.log(err);
}); */

//! create a folder
/* fs.mkdir("newFolder", (err) => {
  console.log(err);
}); */

//! delete a folder
/* fs.rmdir("newFolder", (err) => {
  console.log(err);
}); */
