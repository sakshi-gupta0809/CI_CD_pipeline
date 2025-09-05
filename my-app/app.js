// app.js
const http = require('http');
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Hello from my-app\n');
}).listen(port, () => console.log(`Listening on ${port}`));
