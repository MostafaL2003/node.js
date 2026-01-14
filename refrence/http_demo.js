const http = require("http");

// Create server
http
  .createServer((request, response) => {
    //Write response (When we get request )
    response.write("hi world");
    response.end();
  })
  .listen(5000, () => console.log("server run"));
