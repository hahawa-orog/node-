const express=require('express')
const app=express()
app.get('/response',(req,res)=>{
    // 原始设置响应
    // res.statusCode=202
    // res.statusMessage='i love you'
    // res.setHeader('content-type','text/html;charset=utf-88')
    // res.end('okkk')

    // express响应设置
    res.status(201)
    res.set('content-type','text/html;charset=utf-9')
    // res.send('你好')
    res.end('okkk')
})
app.listen(9000,()=>{
    console.log('9000okk');
})