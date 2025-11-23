function sing(){
    console.log('i can sing');
}

function dance(){
    console.log('i can dance');
}
// 暴露多个函数
module.exports={
    sing,
    dance
}