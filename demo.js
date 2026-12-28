import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
const files=path.resolve('public')
http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1')
 if(url.pathname.startsWith('/api/')){res.writeHead(503,{'Content-Type':'application/json'});return res.end(JSON.stringify({error:'操作デモで起動中です。AI 接続には npm run dev を使ってください。'}))}
 const file=path.resolve(files,'.'+(url.pathname==='/'?'/index.html':url.pathname))
 if(!file.startsWith(files+path.sep)||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'})[path.extname(file)]||'application/octet-stream'})
 if(file.endsWith('index.html'))return res.end(fs.readFileSync(file,'utf8').replace('<head>','<head><meta name=demo>'))
 fs.createReadStream(file).pipe(res)
}).listen(8787,'127.0.0.1',()=>console.log('操作デモ http://127.0.0.1:8787  終了 Ctrl+C'))
