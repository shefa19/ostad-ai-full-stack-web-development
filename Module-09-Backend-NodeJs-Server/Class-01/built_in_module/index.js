// built-in module

// path module
const path = require("path");

const filePath =
  "D:/ostad-ai-full-stack-web-development/Module-09-Backend-NodeJs-Server/Class-01/built_in_module/index.js";

console.log(path.parse(filePath));
console.log(path.dirname(filePath)); // D:/ostad-ai-full-stack-web-development/Module-09-Backend-NodeJs-Server/Class-01/built_in_module

// os module
const os = require("os");
console.log("Operating System is:", os.platform());
console.log("CPU Architecture is:", os.arch());
console.log("Total Memory is:", os.totalmem());
console.log("Free Memory is:", os.freemem());

// url module
const url = require("url");

const myUrl = new URL(
  "https://www.example.com:8080/path/to/resource?name=JohnDoe&age=30#section1",
);
console.log("Protocol:", myUrl.protocol);
console.log("Hostname:", myUrl.hostname);
console.log("Port:", myUrl.port);
console.log("Pathname:", myUrl.pathname);
console.log("Search:", myUrl.search);
console.log("Hash:", myUrl.hash);
