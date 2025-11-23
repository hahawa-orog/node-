const express=require('express')
const app=express();

app.get('/other',(req,res)=>{
    // 路由重定向  例如，当没有登录时，点击购物车，会跳转到登录页面
    res.redirect('https://www.baidu.com')
})

// 下载响应
app.get('/download',(req,res)=>{
    res.download(__dirname+'/singer.json')
})

// json格式响应
app.get('/json',(req,res)=>{
    res.json({name:'yezeze',age:18})

})
app.listen(9000,()=>{
    console.log('9000okk');
})