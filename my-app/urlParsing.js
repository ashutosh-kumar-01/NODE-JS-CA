const http = require("http");
const url = require("url");

http
  .createServer((req, res) => {
    const parsed = url.parse(req.url, true);

    const query = parsed.query.q;

    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(
      JSON.stringify({
        search: query,
      }),
    );
  })
  .listen(3000);

console.log("Server running");
