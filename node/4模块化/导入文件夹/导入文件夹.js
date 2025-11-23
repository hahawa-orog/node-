// 对于自己创建的模块，导入时需要写相对路径，不能省略../和./
// js 和json文件导入时可以不写后缀
// 导入的是文件夹时，会首先检测该文件夹下package.json文件中main 属性对应的文件
// 如果存在则导入，如果不存在会报错
// 如果main属性不存在，或者package.json不存在，则会尝试导入文件夹下的index.js或index.json

const asd=require('./被导入的文件夹')
console.log(asd);
console.log(asd.a);
console.log(asd.b);