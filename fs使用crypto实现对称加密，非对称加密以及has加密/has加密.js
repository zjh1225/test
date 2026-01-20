const crypto = require('crypto');

//哈希算法
const hash = crypto.createHash('MD5'); //创建哈希对象
hash.update('hello world huaqi'); //更新数据
const hashValue = hash.digest('hex'); //计算哈希值
console.log('哈希值：', hashValue); //哈希值： 2c6ee24b09816a6f14f95d1698b24ead8e4e6b0a1d3c