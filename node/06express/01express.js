const express=require('express')
const app=express();
/**
 * req是放松过来的请求的一些数据，常用的有：
 * req.url           // 完整路径+查询串  "/home?id=1"
    req.path          // 纯路径           "/home"        （Express 扩展）
    req.query         // 查询串对象       {id:'1'}       （Express 扩展）
    req.body          请求体
    req.protocol      // "http" | "https"
    req.secure        // true  就是 https
    req.ip            // 客户端 IP（受 trust proxy 影响）
    req.ips           // 如果用了代理，这里放代理链路数组   
    req.headers               // 原生对象，不区分大小写
    * req.params          // 路径参数  /user/:id  →  {id:'123'}
    req.route           // 当前路由的配置对象（调试用）
 * 
 */
app.get('/',(req,res)=>{
    res.end('hello ')
})
app.get('/home/:hh',(req,res)=>{
    console.log('req.method',req.method);
    console.log('req.path',req.path);
    console.log('req.url',req.url);
    console.log('req.protocol',req.protocol);
    console.log('req.ip',req.ip);
    console.log('req.query',req.query);
    console.log('req.headers',req.headers);
    console.log('req.body',req.body);
    console.log('req.params',req.params);
    console.log('req.route',req.route);
    res.end('hello home')
})
app.post('/registry',(req,res)=>{
    res.end('registry')
})
// 所有请求方式
app.all('/login',(req,res)=>{
    res.end('login')
})
// 用来错误返回
app.all('*',(req,res)=>{
    res.end('404 NOT FOUND')
})
app.listen(9000,()=>{
    console.log('9000okk');
})