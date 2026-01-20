const db = require('../config/db');

// 查询全部用户
exports.getUsers = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM user");
        res.send({ status: 200, message: "查询成功", data: rows });
    } catch (err) {
        res.status(500).send({ status: 500, message: "查询失败", error: err });
    }
};

// 新增用户
exports.addUser = async (req, res) => {
    const { username, password } = req.body;

    try {

        const sql = "INSERT INTO user (username, password) VALUES (?, ?)";
        const [result] = await db.query(sql, [username, password]);

        res.send({
            status: 200,
            message: "新增成功",
            data: { id: result.insertId, username }
        });
    } catch (err) {
        res.status(500).send({ status: 500, message: "新增失败", error: err });
    }
};
