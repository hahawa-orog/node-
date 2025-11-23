const http = require('http')
const fs = require('fs')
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
        response.end(data)
    })
    // response.end(filePath)
})
sever.listen(9000, () => {
    console.log('ok');
})