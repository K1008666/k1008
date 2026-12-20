// node scripts/build.cjs   计算 downloads/ 里每个文件的大小与 SHA-256，写出 site/releases.json
'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.resolve(__dirname,'..');
const cfg=JSON.parse(fs.readFileSync(path.join(root,'config.json'),'utf8'));
const base=(cfg.downloadBase||'downloads/').replace(/\/?$/,'/');
function info(file){
  const p=path.join(root,'downloads',file);
  if(!fs.existsSync(p))throw Error('缺少 downloads/'+file);
  const h=crypto.createHash('sha256');
  const fd=fs.openSync(p,'r'),buf=Buffer.alloc(8<<20);let n;
  while((n=fs.readSync(fd,buf,0,buf.length,null))>0)h.update(buf.subarray(0,n));
  fs.closeSync(fd);
  return {file,url:base+encodeURIComponent(file),size:fs.statSync(p).size,sha256:h.digest('hex')};
}
const out={versions:cfg.versions,games:[],tools:[]};
for(const e of cfg.games)out.games.push(Object.assign({},e,info(e.file)));
for(const e of cfg.tools)out.tools.push(Object.assign({},e,info(e.file)));
fs.writeFileSync(path.join(root,'site','releases.json'),JSON.stringify(out,null,1));
console.log('releases.json',out.games.length+out.tools.length,'files');
