const fs = require('fs');
// 语法：fs.writeFile(file,data,[option],callback)
// file  要写入的文件名   有则直接写入，无则创建再写入
// data   写入的数据
// option  配置选项，可选
// callback  回调函数
fs.writeFile('../text/01.txt', 'hello node.js', (err) => {
    // 写入失败，err为错误对象
    // 写入成功，err为null
    if (err) {
        console.log('写入失败');
        return;
    }
    console.log('写入成功');
})