const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

function sendPage(res, filePath, statusCode) {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/html' });
      res.end('<h1>500 Internal Server Error</h1>');
      return;
    }
    res.writeHead(statusCode, { 'Content-Type': 'text/html' });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  let filePath;
  let statusCode = 200;

  if (req.url === '/' || req.url === '/home') {
    filePath = path.join(__dirname, 'public', 'home.html');
  } else if (req.url === '/about') {
    filePath = path.join(__dirname, 'public', 'about.html');
  } else if (req.url === '/contact') {
    filePath = path.join(__dirname, 'public', 'contact.html');
  } else {
    filePath = path.join(__dirname, 'public', '404.html');
    statusCode = 404;
  }

  sendPage(res, filePath, statusCode);
});

server.listen(PORT, () => {
  console.log('Server running on http://localhost:' + PORT);
});
