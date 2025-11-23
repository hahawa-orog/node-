const http=require('http');
// 使用resquest.url 可以获得路径和查询字符串，但是使用不方便，可以导入url模块
const url=require('url');
const sever=http.createServer((request,response)=>{
    // 使用resquest.url 可以获得路径和查询字符串，但是使用不方便，可以导入url模块
    console.log('请求路径'+request.url);
    // url.parse(request.url)  可以输出一个对象，包含路径path,和查询字符串部分，
    // let res=url.parse(request.url)   //第二个参数没有true时，查询字符串部分不会格式化
    // console.log(res);
    // url.parse(request.url,true)  可以将查询字符串格式化，输出为res.query.查询字符串的键
    let res=url.parse(request.url,true)   //第二个参数有true时，查询字符串部分会格式化
    console.log(res.query.pwd);   //pwd为前端查询字符串传过来的键
    response.end('res')
});
sever.listen(9000,()=>{
    console.log('服务器已启动!!!');
})
