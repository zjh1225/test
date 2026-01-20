const express = require('express');
const app = express();
const cors = require('cors');

// 中间件
app.use(cors());
// 解析 JSON 格式的请求体
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// 引入路由
const userRouter = require('./routers/user');
const protectedRouter = require('./routers/protect');
const userSRouter = require('./routers/userSq');




app.use((req, res, next) => {
    let str = '';
    req.on('data', chunk => {
        str += chunk.toString()
        console.log(str);

    })
    req.on('end', () => {

        console.log('请求体接收完毕', str);

    });
    next()

});

// 挂载路由
app.use('/api', userRouter);       // 登录/注册
app.use('/', protectedRouter, userSRouter);     // 受保护的接口
// app.use('/api/user', userSRouter);
// 错误处理中间件
app.use((err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
        return res.status(401).send({ status: 401, message: '无效的token' });
    }
    res.status(500).send({ status: 500, message: '服务器错误', err });
});


// 启动服务器
app.listen(1225, () => {
    console.log('服务器已启动，端口号为 1225');
});
