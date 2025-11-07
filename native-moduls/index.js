// const fs = require("fs");

// fs.writeFile("message.txt", "Hello from NodeJS", (err) => {
//     if(err) throw err;
//     console.log("The file has been saved!");
// })

const fs = require('node:fs');


fs.readFile('./message.txt', 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  } 
  fs.writeFile("message.txt", "Tere-tere", (err) => {
        if(err) throw err;
        console.log("The file has been changed!");
    })
  console.log(data);
});

