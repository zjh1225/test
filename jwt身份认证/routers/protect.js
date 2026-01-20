const express = require('express');
const router = express.Router();
const protectedController = require('../controllers/protectedController');
const jwtMiddleware = require('../middleware/jwtMiddleware');

// 启用 JWT 验证
router.use(jwtMiddleware);
// 管理员权限中间件----局部
const isAdmin = (req, res, next) => {
    if (req.zjh.username !== 'admin') return res.send('没有权限');
    next();
};

// GET /protected
router.get('/protected', isAdmin, protectedController.getProtected);

module.exports = router;
