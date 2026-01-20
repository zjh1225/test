const os = require('os');
const { exec } = require('child_process');
// console.log('操作系统:', os.platform(), '版本:', os.release());
// console.log('CPU:', os.cpus()[0].model, '核数:', os.cpus().length);
//console.log('系统:', os.version());

// const platform = os.platform(); // 操作系统平台

// const open = (path) => {
//     if (platform === 'win32') {
//         exec(`start "" "${path}"`);
//     }
//     else if (platform === 'darwin') {
//         exec(`open "${path}"`);
//     }
//     else if (platform === 'linux') {
//         exec(`xdg-open "${path}"`);
//     }
//     else {
//         console.error('Unsupported platform:', platform);
//     }
// }

//open('https://www.baidu.com/'); // 打开百度首页


console.log(os.homedir()); // 获取当前用户的主目录
console.log(os.tmpdir()); // 获取当前用户的临时目录
console.log(os.hostname()); // 获取主机名
console.log(os.networkInterfaces()); // 获取网络接口信息
console.log(os.arch()); // 获取操作系统架构
console.log(os.cpus().length); // 获取 CPU 信息
