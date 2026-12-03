const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  if (req.url == "/img") {
    let filePath = path.join(__dirname, "image.png");

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
      } else {
        res.writeHead(200, { "Content-Type": "image/jpg" });
        res.end(data);
      }
    });
  }
});

server.listen(5000, () => {
  console.log("Server is running");
});
