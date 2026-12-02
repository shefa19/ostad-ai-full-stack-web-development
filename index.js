const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain" });

  res.write("Hello this is our node js server!");

  res.end();
});

server.listen(5000, () => {
  console.log("Server is running on port 5000");
});
