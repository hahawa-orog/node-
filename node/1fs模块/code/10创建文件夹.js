const fs=require('fs');
// fs.mkdir(路径，回调函数)
// mk=make  dir=directory  文件
fs.mkdir('../创建文件夹',err=>{
    if(err){
        console.log('创建失败');
        return;
    }
    console.log('创建成功');
})