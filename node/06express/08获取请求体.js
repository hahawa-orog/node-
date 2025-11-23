const express=require('express')
const app=express()
// 包body-parser可以解析请求体参数
const bodyParser = require('body-parser')
// 解析json格式的请求体
var jsonParser = bodyParser.json()

// 解析查询字符串格式的请求体
var urlencodedParser = bodyParser.urlencoded({ extended: false })

app.get('/login',(req,res)=>{
    console.log('get',req.query);
    res.send('login get okk')
})


// 在使用urlencodedParser获取请求体的中间件后，req身上会多一个body属性，是一个对象，里面有请求体参数
app.post('/login',urlencodedParser,(req,res)=>{
    console.log('post',req.body);
    res.send('login post okk')
})
app.listen(9000,()=>{
    console.log('9000okk');
})