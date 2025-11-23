const express=require('express')
const app=express()
// 设置静态资源中间件,设置路径
// 静态资源中间件，当请求路径为空时，会返回静态资源里面的index.html
// 动态资源由路由完成，静态资源由静态资源中间件完成
app.use(express.static(__dirname+'/public'))
app.get('/home',(req,res)=>{
    res.send('hello home')
})

app.listen(9000,()=>{
    console.log('9000okk');
})