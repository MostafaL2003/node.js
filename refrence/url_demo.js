const { log } = require("console");
const url = require("url");

const myUrl = new URL("http://mywebsite.com/hello.html?id=100&status=active");

// SERIALIZED URL
console.log(myUrl.href);
//HOSTNAME OR DOMAIN doesnt include port
console.log(myUrl.hostname);
//PATH NAME
console.log(myUrl.pathname);
//SERIALIZDED QUERY
console.log(myUrl.search);
// PARAMS OBJECT LIKE THE PREVIOUS ONE BUT IN OBJECT
console.log(myUrl.searchParams);
//ADD PARAMS
myUrl.searchParams.append("abc", "123");
console.log(myUrl.searchParams);
//LOOP THROW PARAMS
myUrl.searchParams.forEach((value, name) => console.log(`${name} : ${value}`));
