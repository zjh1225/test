const fs = require('fs');
//1.写入文件
//2.追加写入文件
//3.创建可写流
//4.软连接 硬连接

//fs.writeFileSync('test.txt', 'hello world zjh') //1

// fs.writeFileSync('test.txt', '\nhello world zjh', { flag: 'a' }) //2

// fs.appendFileSync('test.txt', '\nhello world huaqi', { flag: 'a' }) //2



//分批写入文件
// const writeStream = fs.createWriteStream('test.txt') //3

// let verse = [
//     '待到秋来九月八',
//     '我花开后百花茶',
//     '少壮不努力',
//     '老大徒伤悲',
//     '我花开后百花茶',
//     '少壮不努力',
//     '老大徒伤悲',
// ]

// verse.forEach((item) => {
//     writeStream.write(item + '\n', 'utf-8', () => {
//         console.log('写入成功')
//     })
// })
// writeStream.end(() => {
//     console.log('全部完成')
// })  

//原始地址 硬链接
// fs.linkSync('test2.txt', 'test.txt') //4

//软连接
// fs.symlinkSync('./test.txt', './test3.txt') //4

fs.mkdirSync('fs写入文件以及分批写入以及实现文件软硬连接', { recursive: true }) //创建目录