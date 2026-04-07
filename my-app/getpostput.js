const http = require("http");

let data = [];

http
  .createServer((req, res) => {
    // a) CRUD operations

    if (req.method === "GET") {
      res.end(JSON.stringify(data));
    } else if (req.method === "POST") {
      data.push("New Product");
      res.end("Product Created");
    } else if (req.method === "PUT") {
      data[0] = "Updated Product";
      res.end("Product Updated");
    } else if (req.method === "DELETE") {
      data.pop();
      res.end("Product Deleted");
    }
  })
  .listen(3000);

// b) MongoDB update query example

console.log(`
MongoDB Query:

db.inventory.updateOne(
{product:"Laptop"},
{$set:{quantity:50}}
)
`);
