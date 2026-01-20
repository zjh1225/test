const crypto = require('crypto');

//对称加密算法


//双方使用同一把钥匙进行加密和解密
//第一个参数是加密算法，第二个参数是加密的密钥，第三个参数是加密的初始向量
let key = crypto.randomBytes(32); //32字节的密钥
let iv = crypto.randomBytes(16); //16字节的初始向量
let algorithm = 'aes-256-cbc'; //加密算法
let cipher = crypto.createCipheriv(algorithm, key, iv); //创建加密对象
cipher.update('hello world zjh', 'utf8', 'hex'); //加密数据
let encrypted = cipher.final('hex'); //获取加密后的数据
console.log('加密后的数据:', encrypted); //打印加密后的数据

//解密算法
//双方使用同一把钥匙进行加密和解密
//第一个参数是加密算法，第二个参数是加密的密钥，第三个参数是加密的初始向量
let decipher = crypto.createDecipheriv(algorithm, key, iv); //创建解密对象
decipher.update(encrypted, 'hex', 'utf8'); //解密数据
let decrypted = decipher.final('utf8'); //获取解密后的数据
console.log('解密后的数据:', decrypted); //打印解密后的数据