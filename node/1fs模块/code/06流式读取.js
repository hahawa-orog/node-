const { log } = require('console');
const fs=require('fs');
const rs=fs.createReadStream('../text/02流式写入.txt');
//  语法：fs.createReadStream(路径)   类似于流式写入
// rs.on('data',chunk=>{})  读取一块就会执行一次回调函数 
rs.on('data',chunk=>{
    // console.log(chunk);
    console.log(chunk.toString());   //一次读取64KB的数据
})


// 最后关闭连接（可选）   类似于流式写入
rs.on('end',()=>{
    console.log('读取结束');
})
