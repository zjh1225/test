const crypto = require('crypto');

//非对称加密算法
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,//长度越长越安全，但是速度越慢
    publicKeyEncoding: {
        type: 'spki',
        format: 'pem'
    },
    privateKeyEncoding: {
        type: 'pkcs8',
        format: 'pem'
    }
})
const encrypted = crypto.publicEncrypt(
    publicKey,
    Buffer.from('hello world huaqi')
)
console.log('加密后的数据：', encrypted.toString('hex')) //加密后的数据： 7v+0j1q5x2+4

const decrypted = crypto.privateDecrypt(
    privateKey,
    encrypted
)
console.log('解密后的数据：', decrypted.toString()) //解密后的数据： hello world huaqi