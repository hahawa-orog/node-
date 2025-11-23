const express=require('express')
const app=express()
app.get('/home',(req,res)=>{
//    获取请求路径
    console.log(req.path);
    // 获取请求参数，查询字符串部分返回的，是对象
    console.log(req.query);
    // 获取版本号
    console.log(req.httpVersion);
    // 获取请求方法
    console.log(req.method);
    res.end('home home')
})

// 占位符可以解决根据商品id来返回对应商品详情页面，有很多很多商品时，写很多路由不显示，可用占位符解决
// :ids为占位符，
app.get('/:ids',(req,res)=>{
    // 获取占位符的值 req.params.ids  ids需要和占位符一直
    console.log(req.params);
    console.log(req.query);
    res.setHeader('content-type','text/html;charset=utf-8')
    res.end('商品详情')
})
app.listen(9000,()=>{
    console.log('9000okkkk');
})