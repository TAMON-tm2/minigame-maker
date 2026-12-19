// src/app.html に src/parts.html を埋め込んで、1ファイルの index.html を作る
// 使い方：node build.js
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const app = fs.readFileSync(path.join(dir, 'src', 'app.html'), 'utf8');
const parts = fs.readFileSync(path.join(dir, 'src', 'parts.html'), 'utf8').replace(/\r\n/g, '\n');
const literal = JSON.stringify(parts).replace(/</g, '\\u003c'); // </script> で切れないように
if (!app.includes('/*@@PARTS@@*/')) throw new Error('差し込み位置がありません');
fs.writeFileSync(path.join(dir, 'index.html'), app.replace('/*@@PARTS@@*/', () => literal));
console.log('index.html を作りました', fs.statSync(path.join(dir, 'index.html')).size, 'bytes');
