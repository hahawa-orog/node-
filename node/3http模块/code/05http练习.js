const http=require('http');
const sever=http.createServer((request,response)=>{
    let url=new URL(request.url,'http://127.0.0.1:900');
    if(url.pathname=='/login'){
    response.setHeader('Content-type','text/html;charset=utf-8')
    response.end('登陆成功')
    }else if(url.pathname=='/reg'){
        response.setHeader('Content-type','text/html;charset=utf-8')
        response.end('注册成功')
    }else{
        response.end('404')
    }
})
sever.listen(900,()=>{
    console.log('ok');
})