const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// GET 查询所有用户
router.get('/list', userController.getUsers);

// POST 新增用户
router.post('/add', userController.addUser);

module.exports = router;
