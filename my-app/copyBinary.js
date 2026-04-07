const fs = require('fs');
const readStream = fs.createReadStream('input.jpeg');
const writeStream = fs.createWriteStream('output.jpeg');

readStream.pipe(writeStream);

writeStream.on('finish', () =>{
    console.log("copying completed");
})

readStream.on('error', (err)=>{
    console.log("Error reading file: ", err);
})

writeStream.on('error', (err) =>{
    console.log("Error writing file: ", err);
})