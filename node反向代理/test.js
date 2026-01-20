const http = require('http');
const fs = require('fs');
const url = require('url');
http.createServer((req, res) => {
    const { pathname } = url.parse(req.url);
    console.log(pathname);

    if (pathname == '/api') {
        res.end('success')
    }
}).listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});