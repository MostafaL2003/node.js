const http = require("http");
const path = require("path");
const fs = require("fs");

const server = http.createServer((req, res) => {
  // if (req.url === "/api/users") {
  //     const users = [
  //     { name: "mostafa", age: "22" },
  //     { name: "mohamed", age: "32" },
  //     ];
  //     res.writeHead(200,{'Content-Type': 'application/json'})
  //     res.end(JSON.stringify(users))
  // }

  //BUILD FILE PATH
  let filePath = path.join(
    __dirname,
    "public",
    req.url === "/" ? "index.html" : req.url
  );
  // get file extension
  let extname = path.extname(filePath);
  //init content type
  let contentType = "text/html";

  switch (extname) {
    case ".js":
      contentType = "text/javascript";
      break;
    case ".css":
      contentType = "text/css";
      break;
    case ".json":
      contentType = "application/json";
      break;
  }

  //readfile

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if ((err.code = "ENONET")) {
        //PAGE NOT FOUND
        fs.readFile(
          path.join(__dirname, "public", "404.html"),
          (err, content) => {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(content, "utf8");
          }
        );
      } else {
        //OTHER ERROR
        res.writeHead(500);
        res.end(`server error ${err.code}`);
      }
    } else {
      //success response
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content, "utf8");
    }
  });
});
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => console.log(`server running on Port : ${PORT}`));
