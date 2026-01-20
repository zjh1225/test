const http = require('http');
const url = require('url');




//req接受前端信,res接受前端的请求
const server = http.createServer((req, res) => {
    const { pathname, query } = url.parse(req.url, true);
    if (req.method === 'GET') {
        console.log(query);

    } else if (req.method === 'POST') {
        if (pathname === '/api/v1/resource') {
            let body = '';
            req.on('data', chunk => {
                body += chunk.toString(); // 将二进制数据转换为字符串
            });
            req.on('end', () => {
                res.end(body); // 返回接收到的请求体
            });
        }

    }
});
//监听端口
const PORT = 98;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});