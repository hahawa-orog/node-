// const express=require('express')
const mysql=require('mysql')
// const app=express()
const db=mysql.createPool({
    host:'127.0.0.1',
    user:'root',
    password:'root',
    database:'bysj'
})


// 检测连接是否成功
// db.query('select 1',(err,result)=>{
//     if(err){
//         return console.log(err.message);
//     }
//     console.log(result);
// })


let str='select * from sdept;'
db.query(str,(err,result)=>{
    if(err){
        return console.log(err.message);
    }
    // 结果时由对象构成的数组
    console.log(result);
})