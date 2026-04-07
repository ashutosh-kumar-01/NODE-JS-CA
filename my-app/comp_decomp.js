const fs = require("fs");
const zlib = require("zlib");

// Compress
const readStream = fs.createReadStream("sample.txt");
const writeStream = fs.createWriteStream("sample.txt.gz");

const gzip = zlib.createGzip();

readStream.pipe(gzip).pipe(writeStream);

writeStream.on("finish", () => {
    console.log("File compressed successfully");

    // Start Decompression AFTER compression completes
    const compressedStream = fs.createReadStream("sample.txt.gz");
    const decompressedStream = fs.createWriteStream("output.txt");

    const gunzip = zlib.createGunzip();

    compressedStream.pipe(gunzip).pipe(decompressedStream);

    decompressedStream.on("finish", () => {
        console.log("File decompressed successfully");
    });
});