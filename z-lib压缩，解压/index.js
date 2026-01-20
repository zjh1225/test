const zlib = require('zlib');
const fs = require('fs');

//压缩----gzip 
//创建一个可读流和一个可写流，分别用于读取和写入文件
//fs.createReadStream()方法用于创建一个可读流，参数是要读取的文件名；fs.createWriteStream()方法用于创建一个可写流，参数是要写入的文件名
//在这里，我们创建了一个可读流input，用于读取index.txt文件，并创建了一个可写流output，用于将压缩后的数据写入index.txt.gz文件
//zlib.createGzip()方法用于创建一个gzip压缩流，input.pipe(zlib.createGzip())的意思是将input流的数据压缩后输出到gzip压缩流中；.pipe(output)的意思是将gzip压缩流的数据输出到output流中
//fs.createReadStream()方法用于创建一个可读流，参数是要读取的文件名；fs.createWriteStream()方法用于创建一个可写流，参数是要写入的文件名
//在这里，我们创建了一个可读流input，用于读取index.txt文件，并创建了一个可写流output，用于将压缩后的数据写入index.txt.gz文件
//zlib.createGzip()方法用于创建一个gzip压缩流，input.pipe(zlib.createGzip())的意思是将input流的数据压缩后输出到gzip压缩流中；.pipe(output)的意思是将gzip压缩流的数据输出到output流中

// const input = fs.createReadStream('index.txt');
// const output = fs.createWriteStream('index.txt.gz');
// //pipe用来连接流，input.pipe(zlib.createGzip()).pipe(output)的意思是将input流的数据压缩后输出到output流中
// input.pipe(zlib.createGzip()).pipe(output)

//解压
// const input2 = fs.createReadStream('index.txt.gz');
// const output2 = fs.createWriteStream('index2.txt');
// input2.pipe(zlib.createGunzip()).pipe(output2)


//解压缩----deflate

// const input = fs.createReadStream('index.txt');
// const output = fs.createWriteStream('index.txt.deflate');
// input.pipe(zlib.createDeflate()).pipe(output)

//解压
// const input2 = fs.createReadStream('index.txt.deflate');
// const output2 = fs.createWriteStream('index3.txt');
// input2.pipe(zlib.createInflate()).pipe(output2)





//http请求压缩--gzip(228B)--deflate(219B)
const http = require('http');
const sever = http.createServer((req, res) => {
    const txt = 'zjh'.repeat(1000); // 1M
    res.setHeader('Content-Encoding', 'gzip'); // 设置响应头，告诉浏览器使用gzip解压缩
    res.setHeader('Content-type', 'text/plan;charset=utf-8')
    let result = zlib.gzipSync(txt); // 压缩
    res.end(result); // 响应

});
sever.listen(3000, () => {
    console.log('server is running at http://localhost:3000')
})