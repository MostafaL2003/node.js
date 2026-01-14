const fs = require("fs");
const path = require("path");

//Create folder
fs.mkdir(path.join(__dirname, "/test"), {}, (err) => {
  if (err) throw err;
  console.log("Folder created");
});

// Create file and write in it (overide files)
fs.writeFile(
  path.join(__dirname, "/test", "hello.txt"),
  "Hello world its me",
  (err) => {
    if (err) throw err;
    console.log("File created and written");

    // update file
    fs.appendFile(
      path.join(__dirname, "/test", "hello.txt"),
      "mostafa mamdouh 22 years old",
      (err) => {
        if (err) throw err;
        console.log("File created and written");
      }
    );
  }
);

//Read file
fs.readFile(path.join(__dirname, "/test", "hello.txt"), "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});

//Rename file
fs.rename(
  path.join(__dirname, "/test", "hello.txt"),
  path.join(__dirname, "/test", "helloworld.txt"),
  (err) => {
    if (err) throw err;
    console.log("File name changed");
  }
);
