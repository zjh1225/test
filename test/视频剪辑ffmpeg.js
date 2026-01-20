const { execSync } = require('child_process');
//使用ffmpeg命令行工具来处理视频文件----裁剪
// execSync(`ffmpeg -ss 0 -to 9 -i test.mp4 test2.mp4`, { stdio: 'inherit' });
//使用ffmpeg命令行工具来处理视频文件----去除水印
execSync(`ffmpeg -i test2.mp4 -vf delogo=x=10:y=10:w=400:h=300 test3.mp4`, { stdio: 'inherit' });