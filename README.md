# Assignment 6 - Node.js HTTP Server

A basic multi-page server using Node.js without Express or any external packages.

## How to Run

Make sure you have Node.js installed, then run:

```
node server.js
```

The server starts on `http://localhost:3000`.

## Routes

- `/` or `/home` — home page
- `/about` — about page
- `/contact` — contact page
- Anything else returns a 404 page

## Reflection

This was my first time building a server without Express so it was interesting to see how much work the http module actually does on its own. The main thing I learned was how to manually check the URL and decide which file to send back, which is basically what routing is. I also got more comfortable with `fs.readFile` and handling the callback — if the file doesn't exist or something goes wrong you have to catch that yourself and send a 500 error. Setting status codes like 200 and 404 manually made me realize Express just does all of this behind the scenes. Overall it gave me a better understanding of what's actually happening when a request comes in.
