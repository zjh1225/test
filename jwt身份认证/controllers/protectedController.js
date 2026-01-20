exports.getProtected = (req, res) => {
    res.send({
        status: 200,
        message: '访问受保护的资源成功',
        data: req.zjh
    });
};
