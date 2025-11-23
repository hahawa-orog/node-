const fs=require('fs');
const ws=fs.createWriteStream('../text/02流式写入.txt');
ws.write('createWriteStream(文件路径)\r\n');
ws.write('与文件之间建立连接之后，');
ws.write('流式写入相当于与文件之间建立了一个通道\r\n可以调用ws.write函数直接写入');
ws.write('流式写入的优点：程序打开一个文件需要资源的，流式写入可以减少打开关闭文件的次数\r\n');
ws.write('流式写入方式适用于大文件写入或者频繁写入的场景,writeFile适用于写入频率较低的场景\r\n');
ws.write('写完之后可以用ws.close()函数关闭连接，\r\n也可以不关闭，在程序执行接收后会回收资源，就会将连接回收\r\n');
ws.close();