const path=require('path');
console.log('dirname',__dirname);
console.log('resolve拼接路径，'+path.resolve(__dirname,'01拼接路径.js'));
console.log('sep是分隔符，不同系统的分隔符不同,windows的分隔符是'+path.sep);
console.log('输出当前文件的路径用__filename==='+__filename);
console.log('输出当前文件夹的路径用__filename==='+__dirname);
