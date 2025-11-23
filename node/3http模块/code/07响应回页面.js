const http=require('http');
const fs=require('fs');
const sever=http.createServer((require,response)=>{
    // 设置响应头，返回的css会没有作用
    // response.setHeader('content-type','text/html;charset=utf-8')
    let {pathname}=new URL(require.url,'http://127.0.0.1');
    if(pathname=='/'){
    let html=fs.readFileSync(__dirname+'/page/01/1.html')
    response.end(html)
    }else if(pathname=='/1.css'){
        let css=fs.readFileSync(__dirname+'/page/01/1.css')
        console.log(css.toString());
        response.end(css)
    }else if(pathname=='/1.js'){
        let js=fs.readFileSync(__dirname+'/page/01/1.js')
        response.end(js)
    }else{
        response.statusCode=404;
        response.statusMessage='Not Found'
    }
})
sever.listen(9000,()=>{
    console.log('okk');
})