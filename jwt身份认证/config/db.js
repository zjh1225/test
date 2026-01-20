const mysql = require('mysql2');

// 创建连接池（推荐）
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'node',
    port: 3306
});

module.exports = pool.promise(); // 返回 promise 版本
