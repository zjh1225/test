// nodejs 定义全局变量
globalThis.age = 18
global.name = 'hello world';
require('./child.js');
//process.argv 是一个包含命令行参数的数组，argv[0] 是 node 的路径，argv[1] 是 js 文件的路径，argv[2] 之后是传入的参数
//例如：node index.js 1 2 3 4 5
console.log(process.argv);
//process.exit(0) 退出进程，0表示正常退出，1表示异常退出
setTimeout(() => {
    console.log('hello world')
}, 3000);
setTimeout(() => {
    console.log('提前结束')
    process.exit(0)

}, 1000)