const say=require('./01暴露单个函数')
// say  就是引入文件暴露的函数
const hobby=require('./02暴露多个函数')
const hobby2=require('./03暴露方法二')
// console.log(say());
// 输出hobby是一个数组，里面是函数
// console.log(hobby);
// console.log(hobby.dance());
// console.log(hobby.sing());


// 暴露函数方法二
console.log(hobby2.dance());