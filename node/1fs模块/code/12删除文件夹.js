const fs=require('fs');
fs.rmdir('../创建文件夹',err=>{
    if(err){
        console.log('删除失败');
        return;
    }
    console.log(__dirname);
    console.log('删除成功');
})