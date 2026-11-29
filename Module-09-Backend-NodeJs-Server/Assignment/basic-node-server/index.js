const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });

  res.end("Welcome to node js Server");
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});
