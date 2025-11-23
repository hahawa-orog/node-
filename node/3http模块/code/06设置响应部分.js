const http=require('http');
const sever=http.createServer((require,response)=>{
    // 设置相应状态码
    response.statusCode=203;
    // 设置相应状态描述（使用很少）
    response.statusMessage='OKOKOK';
    // 响应头
    response.setHeader('content-type','text/html;charset=utf-8')
    response.setHeader('myHeader','zidingyixiangyingtou')   //可以设置自定义响应头
    
})
sever.listen(900,()=>{
    console.log('ok');
})