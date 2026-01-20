const fs = require('node:fs');
const fs2 = require('node:fs/promises');
//readFileSync会阻塞主线程，readFile不会阻塞主线程
//readFileSync是同步的，readFile是异步的
// const reult = fs.readFileSync('./index.txt', 'utf-8', (err, data) => {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log(data);
//     }
// });
// console.log(reult, '2222');
// const reult2 = fs.readFile('./index.txt', 'utf-8', (err, data) => {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log(data);
//     }
// });
// console.log(reult2);
// console.log('------------------');


//promises写法
// const reult2 = fs2.readFile('./index2.txt', 'utf-8').then((data) => {
//     console.log(data);
// })

//处理大文件
// const readStream = fs.createReadStream('./index2.txt');
// readStream.on('data', (chunk) => {
//     console.log(chunk.toString(), 'chunk');
// });
// readStream.on('end', () => {
//     console.log('读取结束');
// });
//读取文件的大小
// const stat = fs.statSync('./index2.txt');
// console.log(stat.size, '文件大小');
//创建文件夹
// fs.mkdir('./testss', (err) => {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log('创建成功');
//     }
// });
//创建递归文件夹
// fs.mkdir('./testss/test2/test3', { recursive: true }, (err) => {
//     if (err) {
//         console.log(err);
//     } else {

//         console.log('创建成功');

//     }
// });
//删除文件夹
// fs.rmdir('./testss/test2/test3', (err) => {
//     if (err) {
//         console.log(err);

//     } else {
//         console.log('删除成功');
//     }
// });
//删除递归文件夹
// fs.rmdir('./testss', { recursive: true }, (err) => {
//     if (err) {
//         console.log(err);

//     } else {
//         console.log('删除成功');
//     }
// });
fs.watch('./index2.txt', (event, filename) => {

    console.log(event, filename)
})