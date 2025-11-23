const express=require('express')
const app=express()
const cors =require('cors')
/**
 * 协议，地址，端口不一致的时候都会发生跨域的问题，可以考虑cors来解决跨域
 * 只需要安装cors  npm i corx  然后将cors配置成全局中间件  
 * 
 * cors有三个响应头  Access-Control-Allow-Origin
                    Access-Control-Allow-Methods
                    Access-Control-Allow-Headers


    Access-Control-Allow-Origin         运行哪个资源访问
    Access-Control-Allow-Methods        可以访问的方式GET, POST, PUT, DELETE
    Access-Control-Allow-Headers        允许哪些自定义请求头
 */

    // app.use(cors)
    app.use(cors({
        origin: 'http://127.0.0.1:5500',      //这里只允许http://127.0.0.1:5500可以实现跨域
        methods: ['GET','POST','PUT','DELETE'],     //允许访问的方式
        allowedHeaders: ['Content-Type','Authorization']   //允许携带的请求头
      }));

app.get('/home',(req,res)=>{
    console.log(123);
    res.send('okkkk')
})

app.listen(9000,()=>{
    console.log('9000ok');
})