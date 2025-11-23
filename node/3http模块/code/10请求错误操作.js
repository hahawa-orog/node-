const http=require('http')
const path=require('path')
const fs=require('fs')
let mimes={
    html:'text/html',
    css:'text/css',
    js:'text/javascript',
    png:'image/png',
    jpg:'image/jpg',
    gif:'image/gif',
    mp3:'audio/mp3',
    mp4:'vedio/mp4',
    json:'application/json'
}
const sever=http.createServer((require,response)=>{
    // 获取读取的文件路径
    const filePath=__dirname+'/page/01'+require.url;
    // 获取文件后缀,并设置响应的请求头
    let ext=path.extname(filePath).slice(1)
    response.setHeader('content-type',mimes[ext]+';charset=utf-8')
    // 读取文件
    fs.readFile(filePath,'utf-8',(err,data)=>{
        if(err){
            console.log(err);
            switch(err.code){
                case 'ENOENT':{
                    response.statusCode=404
                    response.end('404 NOT FOUND')
                    return;
                }
                case 'EPERM':{
                    response.statusCode=405
                    response.end('<h1>访问权限不够</h1>')
                    return;

                }
                default:  {
                    response.statusCode=400
                    response.end('访问失败')
                    return;

                }
            }
        }
        response.end(data)
    })
})

sever.listen(9000,()=>{
    console.log('ok');
})