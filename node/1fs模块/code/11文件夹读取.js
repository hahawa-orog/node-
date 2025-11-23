const fs=require('fs');
fs.readdir('../text',(err,data)=>{
    if(err){
        console.log('读取失败');
        return;
    }
    console.log(data);     //读取的是该文件夹下面的文件名，数组呈现
})