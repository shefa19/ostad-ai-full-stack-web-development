const http = require("http");
const fs = require("fs");
const path = require("path");

// Read HTML and CSS files
const birdsPage = fs.readFileSync(path.join(__dirname, "birds.html"), "utf-8");

const styles = fs.readFileSync(path.join(__dirname, "style.css"), "utf-8");

// Create Server
const server = http.createServer((req, res) => {
  console.log("Request Received:", req.url);

  // HTML Request
  if (req.url === "/" || req.url === "/birds.html") {
    res.writeHead(200, {
      "Content-Type": "text/html",
    });

    res.end(birdsPage);
  }

  // CSS Request
  else if (req.url === "/style.css") {
    res.writeHead(200, {
      "Content-Type": "text/css",
    });

    res.end(styles);
  }

  // Not Found
  else {
    res.writeHead(404, {
      "Content-Type": "text/plain",
    });

    res.end("404 - Page Not Found");
  }
});

// Start Server
server.listen(3000, () => {
  console.log("Server is running on port 3000");
});
