const http = require("http");

const server = http.createServer((req, res) => {
  let url = req.url;

  if (url === "/") {
    res.writeHead(200, { "Content-type": "text/html" });
    res.write("<h2>This is home page</h2>");
    res.end();
  } else if (url === "/about") {
    res.writeHead(200, { "Content-type": "text/html" });
    res.write("<h2>This is about page</h2>");
    res.end();
  } else if (url === "/service") {
    res.writeHead(200, { "Content-type": "text/html" });
    res.write("<h2>This is service page</h2>");
    res.end();
  } else {
    res.writeHead(200, { "Content-type": "text/html" });

    res.end("404 not found");
  }
});

server.listen(5000, () => {
  console.log("server is running");
});
