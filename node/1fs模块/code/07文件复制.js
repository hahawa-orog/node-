const fs=require('fs');
// 方法一
// fs.readFile('../text/02流式写入.txt','utf-8',(err,data)=>{
//     if(err){
//         console.log('读取失败');
//         return ;
//     }
//     // console.log(data);
//     fs.appendFile('../text/01.txt',data,err=>{
//         if(err){
//             console.log('写入失败');
//             return;
//         }
//         console.log('复制成功');
//     })
// })

// 方法二，流式读取，流式写入
const rs=fs.createReadStream('../text/02流式写入.txt');
const ws=fs.createWriteStream('../text/01.txt');
rs.on('data',chunk=>{
    console.log(chunk.toString());
    ws.write(chunk.toString())
    ws.close();
})
rs.on('end',()=>{
    console.log('复制成功');
})
