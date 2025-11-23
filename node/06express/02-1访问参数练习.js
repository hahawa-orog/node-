const express=require('express')
const {singer}=require('./singer.json')
const app=express()
app.get('/:ids',(req,res)=>{
//    console.log(singer);
    // console.log(typeof(Number(req.params.ids)));
    // console.log(req.params.ids);
    // 获取请求的id、
    let id=req.params.ids
    let result=singer.find((item)=>{
        // console.log(typeof(item.id))
        return item.id==Number(id)
    }
    )
    console.log(result);
    res.setHeader('Content-type','text/html;charset=utf-8')
    res.end(JSON.stringify(singer))
})
app.listen(9000,()=>{
    console.log('9000okkk');
})