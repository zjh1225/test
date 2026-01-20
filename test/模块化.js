//--------------------------------------------------------------------commonjs

// //第一种引入自己的模块
// require('./test.js')
// //第二种引入第三方模块
// const md5 = require('md5')
// console.log(md5('zjh'));
// //第三种引入内置模块
// const fs = require('fs')
// console.log(fs);
// //第四种c++拓展
// //第五json文件
// const json = require('./test.json')
// console.log(json);

// const { test } = require('./test.js');
// console.log(test());

// --------------------------------------------------------------------module
import test from './test.js';
test();
