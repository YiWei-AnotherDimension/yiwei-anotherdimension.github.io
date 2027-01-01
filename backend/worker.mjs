// Public endpoints are read and append only. Moderation is through the D1 console.
const columns='id, body, tint, created_at';
const recent="created_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-1 minute')";
const duplicate="body = ?1 AND created_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-10 minutes')";

export function noteFrom(value){
  if(typeof value?.body!=='string'||!Number.isInteger(value.tint)||value.tint<0||value.tint>4)return null;
  const body=value.body.trim();
  if(!body||body.length>120||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(body))return null;
  return {body,tint:value.tint};
}

export default {
  async fetch(request,env){
    const headers={
      'Access-Control-Allow-Origin':env.GALLERY_ORIGIN,
      'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers':'Content-Type',
      'Cache-Control':'no-store',
      'Content-Type':'application/json; charset=utf-8',
      'X-Content-Type-Options':'nosniff'
    };
    const send=(status,value)=>new Response(value===undefined?null:JSON.stringify(value),{status,headers});
    const url=new URL(request.url);
    if(url.pathname!=='/notes')return send(404);
    const origin=request.headers.get('Origin');
    if(origin&&origin!==env.GALLERY_ORIGIN)return send(403);
    if(request.method==='OPTIONS')return send(204);
    try{
      if(request.method==='GET'){
        const before=url.searchParams.get('before');
        if(before!==null&&(!/^[1-9]\d*$/.test(before)||!Number.isSafeInteger(Number(before))))return send(400);
        const query=env.DB.prepare('SELECT '+columns+' FROM gallery_notes WHERE id < ?1 ORDER BY id DESC LIMIT 61');
        const {results}=await query.bind(before===null?Number.MAX_SAFE_INTEGER:Number(before)).all();
        return send(200,results);
      }
      if(request.method!=='POST')return send(405);
      if(!origin)return send(403);
      if(request.headers.get('Content-Type')?.split(';')[0].trim()!=='application/json')return send(415);
      if(Number(request.headers.get('Content-Length'))>2048)return send(413);
      // Bound the body even for chunked uploads.
      if(!request.body)return send(400);
      const reader=request.body.getReader(), decoder=new TextDecoder();
      let bytes=0, input='';
      for(;;){
        const {value,done}=await reader.read();
        if(done)break;
        bytes+=value.byteLength;
        if(bytes>2048){await reader.cancel();return send(413)}
        input+=decoder.decode(value,{stream:true});
      }
      let note;
      try{note=noteFrom(JSON.parse(input+decoder.decode()))}catch{return send(400)}
      if(!note)return send(400);
      // One statement keeps the global quota and duplicate check atomic.
      const saved=await env.DB.prepare(
        'INSERT INTO gallery_notes(body,tint) SELECT ?1,?2 '+
        'WHERE (SELECT count(*) FROM gallery_notes WHERE '+recent+') < 30 '+
        'AND NOT EXISTS (SELECT 1 FROM gallery_notes WHERE '+duplicate+') RETURNING '+columns
      ).bind(note.body,note.tint).first();
      if(saved)return send(201,saved);
      const repeated=await env.DB.prepare('SELECT id FROM gallery_notes WHERE '+duplicate)
        .bind(note.body).first();
      return send(repeated?409:429);
    }catch{return send(503)}
  }
};
