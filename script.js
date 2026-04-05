const fs = require('fs');

// fs.writeFile("hello.txt","Hello World!", function(err){
//     if(err)  console.log(err);
//     else console.log("done");
//     })

//     fs.appendFile("hello.txt","How are you Hello World?", function(err){
//     if(err)  console.log(err);
//     else console.log("done");
//     })

//     fs.rename("hello.txt", "hey.txt", function(err){
//         if(err) console.log(err);
//         else console.log("done");
//     })

// fs.copyFile("hey.txt","./copy/copy.txt", function(err){
//     if(err) console.error(err);
//     else console.log("done");
// })

// fs.unlink("hey.txt", function(err){
//     if(err) console.log(err);
//     else console.log("done");
// })

// fs.rm("./copy", { recursive: true }, (err) => {
//   if (err) console.log(err);
//   else console.log("removed");
// });

// fs.readFile("hello.txt", "Utf8", (err, data) =>{
//     if(err)console.log(err);
//     else console.log(data);
// })

// http - protocol 
// yahi protocol hai ya rule hai jiske follow kre bina aap internet pe na he kuch bhej skte ho, naa hi kuch mangwa skate ho

const http = require("http");

const server = http.createServer(function(req, res){
    res.end("hello world");
})

server.listen(3000);

console.log("Hello World");



