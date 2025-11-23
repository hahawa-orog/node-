const fs=require('fs');
// fs.rename(旧路径，新路径，回调函数)
fs.rename('../text/03重命名.txt','../text/03重命名与移动.txt',err=>{
    if(err){
        console.log('操作失败');
        return;
    }
    console.log('操作成功');
})