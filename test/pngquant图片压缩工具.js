import { exec } from 'child_process';
//quality 0-100 数值越小，压缩率越高，质量越低，数值越大，压缩率越低，质量越高
exec('pngquant image.png --quality=80  --output test.png', (error, stdout, stderr) => {
    console.log(`stdout: ${stdout}`);
    console.error(`stderr: ${stderr}`);
})
