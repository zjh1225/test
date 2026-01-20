const { execSync, exec, spawn, spawnSync, execFile, execFileSync, fork } = require('child_process');

exec('node -v', (error, stdout, stderr) => {
    if (error) {
        console.error(`exec error: ${error}`);
        return;
    }
    console.log(`stdout: ${stdout}`);
    console.error(`stderr: ${stderr}`);
});

console.log('------------------');

const nodeVersion = execSync('node -v', { encoding: 'utf8' });
console.log(`Node version: ${nodeVersion}`);
console.log('------------------');


execSync('D:\\wechat\\WeChat.exe')