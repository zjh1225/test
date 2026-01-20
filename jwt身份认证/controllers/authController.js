const jwt = require('jsonwebtoken');

const secretKey = 'mysecretkey@123';

// 登录逻辑
exports.login = (req, res) => {
    // console.log('收到登录参数:', req.body);

    const user = req.body;

    const token = jwt.sign(
        { username: user.username },
        secretKey,
        { expiresIn: '1h' }
    );

    res.send({ status: 200, message: '登录成功', token });
};

// 注册逻辑
exports.register = (req, res) => {
    // todo: 写入数据库
    res.send({ status: 200, message: '注册成功' });
};
