
const express=require('express')
const app=express()
function check(req,res,next){
    if(req.query.code==521){
        next()
    }else{
        res.send('代码错误')
    }
}
app.get('/home',(req,res)=>{
    
    res.send('home okk')
})
app.get('/login',check,(req,res)=>{
    res.send('login okk')
})
app.get('/admin',check,(req,res)=>{
    res.send('admin okk')
})
app.all('*',(req,res)=>{
    res.send('404 Not Found')
})
app.listen(9000,()=>{
    console.log('9000okkkk');
})