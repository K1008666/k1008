// node scripts/serve.cjs [端口]   本地预览：站点在 /，安装包在 /downloads/（支持断点续传）
'use strict';
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),port=+process.argv[2]||5008;
const types={'.html':'text/html;charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.png':'image/png'};
http.createServer((req,res)=>{
  let u=decodeURIComponent(req.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';
  const p=path.normalize(path.join(root,u.startsWith('/downloads/')?u:'site'+u));
  if(!p.startsWith(root)||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404);return res.end('404');}
  const size=fs.statSync(p).size,ext=path.extname(p).toLowerCase();
  const head={'Content-Type':types[ext]||'application/octet-stream','Accept-Ranges':'bytes'};
  if(u.startsWith('/downloads/'))head['Content-Disposition']='attachment';
  const m=/bytes=(\d*)-(\d*)/.exec(req.headers.range||'');
  if(m){const s=+m[1]||0,e=m[2]?+m[2]:size-1;res.writeHead(206,{...head,'Content-Range':`bytes ${s}-${e}/${size}`,'Content-Length':e-s+1});return fs.createReadStream(p,{start:s,end:e}).pipe(res);}
  res.writeHead(200,{...head,'Content-Length':size});fs.createReadStream(p).pipe(res);
}).listen(port,()=>console.log('http://localhost:'+port));
