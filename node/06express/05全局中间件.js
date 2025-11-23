// 中间件可以像路由回调函数一样访问请求对象（request)和相应对对象（response)
// 中间件就是将功能一样的封装成函数，简化操作
// 分为全局中间件和路由中间件  。
// 全局中间件：当请求发送至服务器后，会先执行全局中间件，然后执行对应的路由函数
// 局部中间件：只有满足某些条件的路由时会执行局部中间件，然后执行对应的路由函数
const express=require('express')
const fs=require('fs')
const app=express()
// 定义中间件
function audit(req,res,next){
    let {path,method,ip,query}=req
    fs.appendFileSync(__dirname+'/audit.log',`${path}--${method}--${ip}---${JSON.stringify(query)}\r\n`,(err)=>{
        if(err){
            console.log('写入错误');
            return
        }
    })
    // 中间件执行结束继续往下
    next();
}
// 调用中间件
app.use(audit)
app.get('/home',(req,res)=>{
    console.log(__dirname);
    res.send('home okk')
})
app.post('/login',(req,res)=>{
    res.send('login okk')
})
app.all('*',(req,res)=>{
    res.send('404 Not Found')
})
app.listen(9000,()=>{
    console.log('9000okkkk');
})