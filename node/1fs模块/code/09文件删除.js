const fs=require('fs');
// 删除方法一   同步方法 unlinkSync
// fs.unlink('../text/04删除.txt',err=>{
//     if(err){
//         console.log('删除失败');
//         return;
//     }
//     console.log('删除成功');
// })


// 删除方法二    同步方法 rmSync
fs.rm('../text/04删除.txt',err=>{
    if(err){
        console.log('删除失败');
        return;
    }
    console.log("删除成功");
})