import express from 'express';

const router = express.Router();

router.get('/detail', (req, res) => {
    res.json({
        code: 200,
        message: '获取详情成功',
    })
});



export default router;