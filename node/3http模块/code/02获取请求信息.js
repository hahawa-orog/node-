const http=require('http');
const sever=http.createServer((request,response)=>{
    // 获取请求方式
    console.log('请求方法'+request.method);
    // 获取请求路径，这里的路径只包括路径和查询字符串
    console.log('请求路径'+request.url);
    // 获取http版本
    console.log('httP版本'+request.httpVersion);
    // 获取请求头
    console.log('request.headers= ',request.headers);
    response.setHeader('Content-type','text/html;charset=utf-8');   //设置响应头
    response.end('hello node.js')
});
sever.listen(9000,()=>{
    console.log('服务器已启动!!!');
})
