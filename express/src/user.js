import express from 'express';

const router = express.Router();

router.get('/get', (req, res) => {
    res.send(req.query);
});

router.post('/login', (req, res) => {


    res.json({
        code: 200,
        message: '登录成功',
    })
});

router.post('/register', (req, res) => {
    res.json({
        code: 200,
        message: '注册成功',
    })
})

export default router;