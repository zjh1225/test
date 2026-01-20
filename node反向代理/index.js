const http = require('http');
const fs = require('fs');
const url = require('url');
const { createProxyMiddleware } = require('http-proxy-middleware');
const html = fs.readFileSync('./index.html')
const config = require('./zjh.config.js');
http.createServer((req, res) => {
    const { pathname } = url.parse(req.url);
    const proxyList = Object.keys(config.sever.proxy)
    if (proxyList.includes(pathname)) {
        const proxy = createProxyMiddleware(config.sever.proxy[pathname]);
        return proxy(req, res);
    }
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);


}).listen(98, () => {
    console.log('Server is running on http://localhost:98');
});   