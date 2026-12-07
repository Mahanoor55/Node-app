
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <h1>Welcome to My Node App!</h1>
        <p>Hello Mannu! Node.js is working.</p>
    `);
});

server.listen(3000, () => {
    console.log('App running at http://localhost:3000');
});
