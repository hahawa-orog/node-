const http=require('http');
const sever=http.createServer((request,response)=>{
    response.end('hello node.js')
});
sever.listen(9000,()=>{
    console.log('服务器已启动!!!');
})
