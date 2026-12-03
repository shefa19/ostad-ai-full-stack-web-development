const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url == "/api") {
    let user = {
      name: "Shefa",
      age: 24,
      profession: "Developer",
    };

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(user));
  }
});

server.listen(5000, () => {
  console.log("Server running");
});
