const fs=require('fs');
//     \r\n表示换行
fs.appendFile('../text/01.txt','\r\nhello world!',err=>{
    if(err){
        console.log('写入失败');
        return;
    }
    console.log('成功');
})