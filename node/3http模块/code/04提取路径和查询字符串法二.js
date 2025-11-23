const http=require('http');
const sever=http.createServer((request,response)=>{
    // new URl里面应该是一个完成的地址，包括协议，主机名，端口，路径，查询字符串
    // let url=new URL('http://www.baidu.com/search?pwd=123')  完整写法一
    // let url=new URL('/search?pwd=123','http://www.baidu.com)  完整写法二
    let url=new URL(request.url,'http://127.0.0.1:900')
    console.log('request.url='+request.url);
    console.log(url);   //url为一个对象
    // 想要输出查询字符串部分
    console.log(url.searchParams.get('pwd'));
    response.end('hello')
})
sever.listen(900,()=>{
    console.log('正常启动');
})