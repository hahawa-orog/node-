const express = require('express')
const mysql = require('mysql')
const app = express()
const db = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: 'root',
    database: 'bysj'
})

app.get('/home', (req, res) => {
    let str1 = 'select * from sdept;'
    let str2 = 'select * from stu_info;'
    db.query('select * from sdept;',(err, result) => {
        if (err) {
            return console.log(err.message);
        }
        // 结果时由对象构成的数组
        // console.log(result);
        res.send(result)
    })
})
app.listen(9000,()=>{
    console.log('okkk');
})
