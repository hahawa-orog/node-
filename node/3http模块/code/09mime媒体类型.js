const http = require('http')
const fs = require('fs')
const path=require('path')
let mimes={
    html:'text/html',
    css:'text/css',
    js:'text/javascript',
    png:'image/png',
    jpg:'image/jpg',
    gif:'image/gif',
    mp3:'audio/mp3',
    mp4:'vedio/mp4',
    json:'application/json'
}
const sever = http.createServer((require, response) => {
    let { pathname } = new URL(require.url, 'http://127.0.0.1')
    let filePath = __dirname + '/page/01' + pathname
    console.log(filePath);
    // response.setHeader('content-type', 'text/html;charset=utf-8')
    fs.readFile(filePath, (err, data) => {
        console.log(data);
        if (err) {
            response.end('读取失败')
            return;
        }
        // 获取文件后缀    .html.slice(1)
        let ext=path.extname(filePath).slice(1);
        let type=mimes[ext]
        if(type){   //如果存在对应类型，
        response.setHeader('content-type',type+';charset=utf-8')
        }else{   //如果不存在对应类型
            response.setHeader('content-type','application/octet-stream')
        }
        response.end(data)
    })
    // response.end(filePath)
})
sever.listen(9000, () => {
    console.log('ok');
})