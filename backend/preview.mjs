// Local integration preview. Run with Node 24. Nothing is written to the site.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { createInterface } from 'node:readline';
import assert from 'node:assert/strict';
import worker from './worker.mjs';

const db=new DatabaseSync(':memory:');
db.exec(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'));
const root='http://127.0.0.1:8787';
const env={
  GALLERY_ORIGIN:root,
  DB:{prepare(sql){
    return {bind(...args){
      const params=[];
      const stmt=db.prepare(sql.replace(/\?(\d+)/g,(_,n)=>{params.push(args[Number(n)-1]);return '?'}));
      return {first:()=>stmt.get(...params),all:()=>({results:stmt.all(...params)})};
    }};
  }}
};

if(process.argv.includes('--test')){
  const call=(method='GET',body,path='/notes')=>worker.fetch(new Request(root+path,{
    method,headers:{Origin:root,'Content-Type':'application/json'},body:JSON.stringify(body)
  }),env);
  const post=body=>call('POST',{tint:1,body});
  assert.equal((await call('DELETE')).status,405);
  assert.equal((await post('   ')).status,400);
  assert.equal((await post('x'.repeat(121))).status,400);
  assert.equal((await call('POST',{tint:5,body:'test'})).status,400);
  assert.equal((await post('一张纸条')).status,201);
  assert.equal((await post('一张纸条')).status,409);
  for(let i=1;i<30;i++)assert.equal((await post('Note '+i)).status,201);
  assert.equal((await post('Over quota')).status,429);
  assert.equal((await (await call()).json()).length,30);
  assert.equal((await (await call('GET',undefined,'/notes?before=3')).json()).length,2);
  db.prepare('DELETE FROM gallery_notes WHERE id = ?').run(1);
  assert.equal((await (await call()).json()).length,29);
  db.close();
  console.log('Guestbook SQLite integration passed.');
}else{
  const files=new Set(['index.html','apple.js','materials.js','reader02.js','issue02.css','issue02.js','guestbook.js','guestbook.css']);
  const types={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',png:'image/png',woff2:'font/woff2'};
  createServer(async(req,res)=>{
    try{
      if(req.headers.host!=='127.0.0.1:8787')return res.writeHead(403).end();
      const url=new URL(req.url,root);
      if(url.pathname==='/notes'){
        const request=new Request(url,{headers:req.headers,method:req.method,
          ...(req.method==='POST'?{body:req,duplex:'half'}:{})});
        const result=await worker.fetch(request,env);
        res.writeHead(result.status,Object.fromEntries(result.headers));
        res.end(await result.text());
        return;
      }
      const file=url.pathname.slice(1)||'index.html';
      if(!files.has(file)&&!/^assets\/[a-zA-Z0-9_/-]+\.(svg|jpe?g|png|webp|woff2)$/.test(file))return res.writeHead(404).end();
      let bytes=readFileSync(new URL('../'+file,import.meta.url));
      if(file==='guestbook.js')bytes=bytes.toString().replace("const endpoint = '';","const endpoint = '/notes';");
      res.writeHead(200,{'Content-Type':types[file.split('.').pop()],'Cache-Control':'no-store'});res.end(bytes);
    }catch{res.writeHead(404).end()}
  }).listen(8787,'127.0.0.1',()=>console.log(root+'/#gallery'));
  // Commands are only accepted at the local console.
  console.log('list  |  delete <id>  |  Ctrl+C to stop and discard preview notes');
  createInterface({input:process.stdin}).on('line',line=>{
    if(line==='list')console.table(db.prepare('SELECT * FROM gallery_notes ORDER BY id DESC').all());
    if(/^delete [1-9]\d*$/.test(line))console.log(db.prepare('DELETE FROM gallery_notes WHERE id=?').run(Number(line.slice(7))));
  });
}
