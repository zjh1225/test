import express from 'express';

const app = express();
console.log(app.use);
app.use('/', (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    next(); // 确保调用 next() 继续处理请求
});


app.get('/api/data', (req, res) => {
    const data = {
        message: 'Hello',
        timestamp: new Date(),
        code: 200,
    };
    res.json(data);
});
app.listen(3001, () => {
    console.log('API server is running on http://localhost:3000/api/data');
});