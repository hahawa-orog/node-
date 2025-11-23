const { log } = require('console');
const fs=require('fs');
// 异步读取
console.log(1111111)
fs.readFile('../text/04同步和异步读取的区别.txt','utf-8',(err,data)=>{
    if(err){
        console.log('读取失败');
        return;
    }
    console.log(data);
    // console.log(data.toString());
})
console.log(222222);


// 同步读取
// console.log(1111111);
// let html1=fsle.readFiSync('../text/04同步和异步读取的区别.txt','utf8')

// console.log(html1);
// console.log(2222222);