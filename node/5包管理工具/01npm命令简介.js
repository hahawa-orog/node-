// npm init   初始化，会创建一个文件  交互式
// 根据提示创建以后，会有一个package.json 文件，这是包的配置文件



// 查找包
//   1.www.npmjs.com
// 2.命令行  npm s math(查找相关)

// 包下载  npm i
// 想要安装包，必须先初始化
// npm i 包名  之后，包被下载，然后文件夹下多出俩文件（package-lock.json,node_modules),
// node_modules是包的存放路径，所有下载的包都会存放在node_modules里
// package-lock.json是固定包的版本信息，确保将来再次安装包时的版本与此次安装的版本一致



// 例子：npm i uniq  (数组去重的包)
// npm config get registry   查看安装包的来源
// npm config set registry https://registry.npm.taobao.org  设置淘宝镜像


// require  流程
// 在引入包时，例const uniq=requrie('uniq')
// 会引入node_modules里面的uniq的文件夹，
// 引入文件夹，就会去该文件夹里面查找package.json 里的main 属性的路径
// 


// 安装指定版本的包 npm i jquery@1.11.2
// 局部删除包  npm remove  uniq
// 局部删除包  npm r  uniq
// 全局删除包   npm remove -g nodemon

// 开发依赖和生产依赖
// npm i -S uniq   生产依赖   写代码阶段使用，上线以后也要使用
// npm i -D uniq   开发依赖    只在写代码阶段使用
// npm i -g nodemon   全局安装，可以在任意命令行终端安装




// 发布包
// 发布包
// 发布包
// 创建文件夹，并创建index.js，index.js需要和package.json里面的main属性值一样，在文件中声明函数，使用module.exports暴露
// npm 初始化工具包，package.json填写报的信息，包名字唯一
// 修改为官方镜像（nrm use npm)，淘宝镜像只能读，不能写
// 命令行下npm login  填写相关用户信息
// npm publish 提交包


// 更新包
// 更新包
// 更新包
// 直接更新代码，测试代码
// 修改package.json版本号
// npm publish