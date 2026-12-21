import fs from 'fs';
const t = fs.readFileSync('index.html','utf8');
fs.mkdirSync('tools-report',{recursive:true});
let n=0;
for(let i=30000;i<t.length;i+=29000){ n++; fs.writeFileSync('tools-report/r'+n+'.txt', t.slice(i,i+29000)); }
fs.writeFileSync('tools-report/meta.txt','len='+t.length+' parts='+n+'\n');
console.log('extract ok len='+t.length);