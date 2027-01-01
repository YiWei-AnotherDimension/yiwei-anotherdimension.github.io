// The gallery owns navigation. The wall owns its camera, gestures and storage.
window.visitorWall = (() => {
  // Set this to the deployed worker's /notes URL to enable the public wall.
  const endpoint = '';
  const colors = ['#f4dfaa','#c3dbe4','#edc7b5','#ccdac0','#e2d3e2'];
  const labels = {
    zh: ['去留言墙','留言墙','返回展厅','写一张','贴上墙','关闭','向左看','向右看','缩小','放大','回到中央',
      '如果有一句话，想留给下一个走进来的人……','异维周记','写下想留在这里的话','匿名公开，请勿填写联系方式。','本机预览 · 仅此浏览器可见','保存预览',
      '拖动画面，滚轮或双指缩放','暂时读不到留言','再试一次','未能贴上，文字已保留。','请稍后再贴。','这句话已经贴过了。','更早的留言','正在贴上…',
      '米黄 浅蓝 杏粉 鼠尾草绿 淡紫','匿名来客','正在取回留言…','便签颜色','返回最新留言'],
    en: ['Guestbook','Guestbook','Gallery','Write','Post note','Close','Pan left','Pan right','Zoom out','Zoom in','Recenter',
      'A few words for the next person who walks in…','Another Dimension','Leave a few words here','Anonymous and public. Omit contact details.','Preview · This browser only','Save preview',
      'Drag to move · Scroll or pinch to zoom','Notes unavailable','Retry','Could not save. Your draft is here.','Try again in a minute.','Already posted.','Older notes','Saving…',
      'Wheat Blue Peach Sage Lilac','Anonymous','Loading notes…','Paper color','Latest notes']
  };
  const door = document.querySelector('.guest-door');
  const portal = document.createElement('button');
  portal.type='button'; portal.className='guest-portal'; portal.tabIndex=-1;
  portal.setAttribute('aria-hidden','true');
  const dialog = document.createElement('dialog');
  dialog.id='guestbook';
  dialog.setAttribute('aria-labelledby','gw-title');
  dialog.innerHTML = `
    <div class="gw-lens">
      <div class="gw-world">
        <div class="gw-plane gw-end" aria-hidden="true"><div class="gw-sky"></div></div>
        <div class="gw-plane gw-west"></div><div class="gw-plane gw-floor"></div>
        <div class="gw-plane gw-roof"></div><div class="gw-seat"></div>
        <div class="gw-plane gw-east"><div class="gw-origin"></div></div>
      </div>
    </div>
    <div class="gw-ui">
      <header><h2 id="gw-title"><span data-word="1"></span><small>Echo Room</small></h2>
      <button class="gw-back" autofocus>←　<span data-word="2"></span></button></header>
      <footer>
        <div class="gw-status"><span role="status"></span><button class="gw-retry" data-word="19" hidden></button><button class="gw-older" data-word="23" hidden></button><button class="gw-latest" data-word="29" hidden></button></div>
        <nav>
          <button data-label="6" class="gw-left">←</button><button data-label="7" class="gw-right">→</button>
          <button data-label="8" class="gw-minus">−</button><button data-label="10" class="gw-reset">100%</button>
          <button data-label="9" class="gw-plus">+</button><button class="gw-write" data-word="3"></button>
        </nav>
      </footer>
    </div>
    <div class="gw-sheet" role="dialog" aria-modal="true" aria-labelledby="gw-subject" hidden>
      <form class="gw-form">
        <header><strong id="gw-subject"></strong><button class="gw-dismiss" type="button" data-label="5">✕</button></header>
        <div class="gw-full" dir="auto" hidden></div>
        <textarea rows="5" dir="auto" required maxlength="120" data-label="13"></textarea>
        <div class="gw-inks" role="radiogroup" data-label="28"></div>
        <p class="gw-help" role="status"></p>
        <footer><small class="gw-count"></small><button class="gw-post" type="submit"></button></footer>
      </form>
    </div>`;
  document.body.append(dialog);
  const el = s=>dialog.querySelector(s);
  const lens=el('.gw-lens'), world=el('.gw-world'), origin=el('.gw-origin'), ui=el('.gw-ui');
  const sheet=el('.gw-sheet'), form=el('form'), field=el('textarea'), inks=el('.gw-inks');
  const post=el('.gw-post'), status=el('.gw-status span'), back=el('.gw-back');
  const hall=document.querySelector('.room');
  const prefersStill=matchMedia('(prefers-reduced-motion: reduce)');
  let t=labels.zh, leave, notes=[], pageBefore=null, ready=false, busy=false, focusReturn;
  const pitch=244;
  let scale=1, dx=0, dy=0, limitX=0, limitY=0, rows=3, base=1;
  let flight=0, walkAnimation, generation=0, reading=0, refreshTimer;
  let selected=0;
  const pointers=new Map();
  const bound=(x,min,max)=>Math.max(min,Math.min(max,x));
  const pad=n=>String(n).padStart(2,'0');
  function dateOf(note){
    const d=new Date(note.created_at);
    return d.getFullYear()+'.'+pad(d.getMonth()+1)+'.'+pad(d.getDate());
  }
  colors.forEach((c,i)=>{
    const label=document.createElement('label'), radio=document.createElement('input');
    radio.type='radio'; radio.name='tone'; radio.value=i; radio.checked=i===0;
    radio.style.setProperty('--ink',c);
    radio.onchange=()=>{selected=i;form.style.setProperty('--paper-tone',c)};
    label.append(radio); inks.append(label);
  });
  function translate(lang){
    t=labels[lang]||labels.zh;
    door.querySelector('span').textContent=lang==='cat'?'喵喵留言':t[0];
    door.setAttribute('aria-label',t[0]);
    dialog.querySelectorAll('[data-word]').forEach(x=>x.textContent=t[x.dataset.word]);
    dialog.querySelectorAll('[data-label]').forEach(x=>{
      x.title=t[x.dataset.label];x.setAttribute('aria-label',x.title);
    });
    inks.querySelectorAll('input').forEach((x,i)=>x.setAttribute('aria-label',t[25].split(' ')[i]));
    field.placeholder=t[13];
    post.textContent=t[endpoint?4:16];
  }

  // At the end of the turn, the camera is exactly one focal length
  // from the east wall. A CSS pixel on that wall then equals a screen pixel.
  function sizeRoom(){
    const w=dialog.clientWidth,h=dialog.clientHeight,u=Math.max(w,1.14*h);
    for(const [name,value] of Object.entries({depth:.78,length:2.1,height:1.04,mid:-.55,far:-1.6})){
      lens.style.setProperty('--'+name,value*u+'px');
    }
    rows=h<490?1:h<750?2:3;
    base=bound(Math.min((h-(h<490?124:196))/(rows*233),w/272),.42,1.12);
    base=Math.min(base,1.04);
  }
  function camera(progress){
    const smooth=x=>x*x*(3-2*x);
    const yaw=smooth(bound((progress-.17)/.83,0,1))*90;
    const advance=smooth(bound(progress/.87,0,1));
    world.style.transform='translateZ(var(--depth)) rotateY('+yaw+'deg) translateZ(calc(var(--depth) * '+(advance*.55/.78)+'))';
  }
  function enterRoom(instant){
    const still=instant||prefersStill.matches;
    const portrait=innerWidth<=innerHeight;
    const doorX=portrait?7.5:8.2,doorY=portrait?71.5:69;
    const approach=(x,y,n)=>'translate('+x+'%,'+y+'%) scale('+n+')';
    if(!still){
      walkAnimation=hall.animate([
        {transform:approach(0,0,1),filter:'brightness(1)'},
        {offset:.56,transform:approach(31,-13,4.9),filter:'brightness(.85)'},
        {transform:approach(50-doorX,50-doorY,17),filter:'brightness(.08)'}
      ].map(k=>({...k,transformOrigin:doorX+'% '+doorY+'%'})),
      {duration:1210,easing:'cubic-bezier(.44,.03,.77,1)',fill:'forwards'});
    }
    const start=performance.now();
    function frame(now){
      const ms=still?3400:now-start;
      dialog.style.opacity=bound((ms-940)/300,0,1);
      const turn=bound((ms-1180)/1880,0,1);
      camera(turn);
      ui.style.opacity=bound((ms-2780)/410,0,1);
      if(ms>=1250&&walkAnimation){walkAnimation.cancel();walkAnimation=null}
      if(ms<3190)flight=requestAnimationFrame(frame);
      else{
        ready=true;flight=0;lens.classList.add('gw-arrived');
        lens.inert=false;ui.inert=false;back.focus({preventScroll:true});
      }
    }
    frame(start);
  }

  // Stable columns extend to either side. Keep the newest card near the eye.
  function slot(i,r){
    const col=Math.floor(i/r), sign=col%2?1:-1;
    const row=(i%r+Math.floor(r/2))%r;
    return [sign*Math.ceil(col/2)*244+(i*17%19-9), (row-(r-1)/2)*234+(i*13%17-8)];
  }
  function update(){
    const z=base*scale;
    const xMax=limitX*z, yMax=limitY*z;
    dx=bound(dx,-xMax,xMax);dy=bound(dy,-yMax,yMax);
    origin.style.transform='translate('+dx+'px,'+dy+'px) scale('+z+')';
    el('.gw-reset').textContent=Math.round(100*scale)+'%';
    el('.gw-east').style.backgroundPosition='center,center,calc(50% + '+(dx*.16)+'px) calc(50% + '+(dy*.16)+'px)';
    el('.gw-plus').disabled=scale>=2.6;
    el('.gw-minus').disabled=scale<=.55;
    el('.gw-left').disabled=dx>=xMax;
    el('.gw-right').disabled=dx<=-xMax;
  }
  function zoom(next,x=0,y=0){
    const value=bound(next,.55,2.6), ratio=value/scale;
    dx=x+(dx-x)*ratio;dy=y+(dy-y)*ratio;scale=value;update();
  }
  function reset(){
    dx=dy=0;scale=1;update();
  }
  function draw(fresh=false){
    origin.replaceChildren();limitX=0;limitY=0;
    const items=notes.slice();
    if(pageBefore===null)items.splice(Math.min(1,items.length),0,null);
    items.forEach((note,i)=>{
      const paper=document.createElement('button');
      const [x,y]=items.length===1?[0,0]:slot(i,items.length<=3?1:rows);
      limitX=Math.max(limitX,Math.abs(x));limitY=Math.max(limitY,Math.abs(y));
      paper.className='gw-paper'+(note?'':' gw-invite')+(fresh&&!i?' gw-new':'');
      paper.style.left=x+'px';paper.style.top=y+'px';
      paper.style.setProperty('--slant',((i*37+5)%11-5+(i===0?-3:0))+'deg');
      paper.style.setProperty('--paper-tone',note?colors[note.tint]:'#f4e9cd');
      const body=document.createElement('span'), tag=document.createElement('small');
      body.dir='auto'; body.textContent=note?note.body:t[11];
      tag.textContent=note?dateOf(note):'— '+t[12]+' ↗';
      paper.append(body,tag);
      paper.onclick=()=>editor(note,paper);
      paper.onfocus=()=>{if(paper.matches(':focus-visible')&&ready){
        dx=-x*base*scale;dy=-y*base*scale;update();
      }};
      origin.append(paper);
    });
    limitX+=100;limitY+=100;
    update();
  }
  const step=direction=>{dx+=direction*base*scale*pitch;update()};
  el('.gw-minus').onclick=()=>zoom(scale/1.26);
  el('.gw-plus').onclick=()=>zoom(scale*1.26);
  el('.gw-left').onclick=()=>step(1);
  el('.gw-right').onclick=()=>step(-1);
  el('.gw-reset').onclick=reset;
  lens.addEventListener('wheel',e=>{
    if(!ready)return;
    e.preventDefault();
    if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)){
      dx-=e.deltaX||e.deltaY;update();
    }else zoom(scale*Math.exp(-e.deltaY*(e.deltaMode ? .04 : .002)),e.clientX-innerWidth/2,e.clientY-innerHeight/2);
  },{passive:false});
  function gesture(){
    const [a,b=a]=[...pointers.values()];
    return [(a.x+b.x)/2,(a.y+b.y)/2,Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))];
  }
  let moved=false;
  lens.onpointerdown=e=>{
    if(!ready||e.button!==0||pointers.size>=2)return;
    moved=pointers.size>0;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY});
    e.target.setPointerCapture(e.pointerId);
  };
  lens.onpointermove=e=>{
    const point=pointers.get(e.pointerId);if(!point)return;
    if(!moved&&Math.hypot(e.clientX-point.sx,e.clientY-point.sy)<5)return;
    moved=true;
    const [x,y,d]=gesture();
    point.x=e.clientX;point.y=e.clientY;
    const [nx,ny,nd]=gesture();
    dx+=nx-x;dy+=ny-y;
    zoom(scale*nd/d,nx-innerWidth/2,ny-innerHeight/2);
  };
  lens.onpointerup=lens.onpointercancel=lens.onlostpointercapture=e=>pointers.delete(e.pointerId);
  lens.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();e.stopPropagation()}},true);

  // A deliberately separate local preview. A network error must never silently
  // downgrade a public post to a browser-only copy.
  const key='yiwei-wall-preview-v1';
  const valid=n=>n&&Number.isSafeInteger(n.id)&&n.id>0&&typeof n.body==='string'&&
    n.body.length<=120&&Number.isInteger(n.tint)&&n.tint>=0&&n.tint<colors.length&&
    Number.isFinite(Date.parse(n.created_at));
  async function request(before, draft){
    if(!endpoint){
      const list=JSON.parse(localStorage.getItem(key)||'[]').filter(valid);
      if(!draft)return list.filter(n=>!before||n.id<before).slice(0,61);
      const note={...draft,id:(list[0]?.id||0)+1,created_at:new Date().toISOString()};
      localStorage.setItem(key,JSON.stringify([note,...list]));return note;
    }
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
    try{
      const response=await fetch(endpoint+(before?'?before='+before:''),{
        ...(draft?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(draft)}:{}),
        cache:'no-store',signal:controller.signal,credentials:'omit'
      });
      if(!response.ok)throw new Error(String(response.status));
      return await response.json();
    }finally{clearTimeout(timeout)}
  }
  async function load(before=null,placed=null,quiet=false){
    const token=++reading;
    if(!quiet)status.textContent=t[27];
    el('.gw-retry').hidden=true;
    try{
      const data=await request(before);
      if(token!==reading)return;
      if(!Array.isArray(data)||!data.every(valid))throw new Error('Bad response');
      if(placed&&!data.some(n=>n.id===placed.id))data.unshift(placed);
      if(quiet&&(!sheet.hidden||pointers.size||busy||origin.contains(document.activeElement)))return;
      const keepCards=(placed||quiet)&&notes.length===Math.min(data.length,60)&&notes.every((n,i)=>n.id===data[i].id);
      notes=data.slice(0,60);pageBefore=before;
      el('.gw-older').hidden=data.length<=60;
      el('.gw-latest').hidden=!before;
      status.textContent=t[endpoint?17:15];
      if(!keepCards){if(!quiet)reset();draw()}
    }catch{
      if(token!==reading)return;
      if(placed){pageBefore=null;el('.gw-latest').hidden=true}
      status.textContent=t[18];el('.gw-retry').hidden=false;
      el('.gw-retry').onclick=()=>load(before);
    }
  }
  addEventListener('storage',e=>{
    if(!endpoint&&dialog.open&&sheet.hidden&&e.key===key)load();
  });
  el('.gw-older').onclick=()=>{if(notes.length)load(notes[notes.length-1].id)};
  el('.gw-latest').onclick=()=>load();
  function count(){
    el('.gw-count').textContent=field.value.length+' / 120';
    post.disabled=busy||!field.value.trim();
  }
  field.oninput=count;
  function editor(note,trigger){
    if(!ready||busy)return;
    focusReturn=trigger;lens.inert=ui.inert=true;sheet.hidden=false;
    form.style.setProperty('--paper-tone',colors[note?note.tint:selected]);
    el('#gw-subject').textContent=note?t[26]+' · '+dateOf(note):t[3];
    el('.gw-full').textContent=note?note.body:'';
    el('.gw-full').hidden=!note;
    field.hidden=inks.hidden=el('.gw-form footer').hidden=!!note;
    el('.gw-help').textContent=note?'':t[endpoint?14:15];
    count();(note?el('.gw-dismiss'):field).focus({preventScroll:true});
  }
  function dismiss(){
    if(busy)return;
    sheet.hidden=true;ui.inert=lens.inert=false;
    (focusReturn?.isConnected?focusReturn:back).focus({preventScroll:true});
  }
  el('.gw-write').onclick=e=>editor(null,e.currentTarget);
  el('.gw-dismiss').onclick=dismiss;
  sheet.onclick=e=>{if(e.target===sheet)dismiss()};
  form.onsubmit=async e=>{
    e.preventDefault();
    const body=field.value.trim();
    if(field.hidden||!body||body.length>120||busy)return;
    const token=generation;
    busy=true;count();post.textContent=t[24];field.readOnly=true;
    try{
      const saved=await request(null,{body,tint:selected});
      if(!valid(saved))throw new Error('Invalid response');
      if(token!==generation)return;
      field.value='';busy=false;dismiss();back.focus({preventScroll:true});
      notes=[saved,...(pageBefore?[]:notes)].slice(0,60);pageBefore=null;reset();draw(true);
      load(null,saved);
    }catch(error){
      if(token===generation)el('.gw-help').textContent=t[error.message==='409'?22:error.message==='429'?21:20];
    }finally{
      if(token===generation){busy=false;field.readOnly=false;post.textContent=t[endpoint?4:16];count()}
    }
  };
  dialog.oncancel=e=>{e.preventDefault();if(!sheet.hidden)dismiss();else leave()};
  dialog.onkeydown=e=>{
    if(!sheet.hidden||!ready||e.ctrlKey||e.altKey||e.metaKey)return;
    switch(e.key){
      case 'ArrowLeft':step(1);break;
      case 'ArrowRight':step(-1);break;
      case 'ArrowDown':dy-=100;update();break;
      case 'ArrowUp':dy+=100;update();break;
      case '+':case '=':zoom(scale*1.26);break;
      case '-':zoom(scale/1.26);break;
      case '0':reset();break;
      default:return;
    }
    e.preventDefault();
  };
  addEventListener('resize',()=>{
    if(!dialog.open)return;
    sizeRoom();draw();
  });
  return {
    connect(enter,exit){
      leave=exit;back.onclick=exit;
      door.hidden=false;door.after(portal);portal.onclick=door.onclick=enter;
    },
    translate,
    open(instant){
      generation++;ready=false;lens.classList.remove('gw-arrived');
      dialog.style.opacity=0;ui.inert=lens.inert=true;
      dialog.showModal();sizeRoom();notes=[];pageBefore=null;reset();draw();
      el('.gw-latest').hidden=el('.gw-older').hidden=true;
      enterRoom(instant);load();
      if(endpoint)refreshTimer=setInterval(()=>{
        if(!document.hidden&&sheet.hidden&&!busy&&pageBefore===null&&!pointers.size)load(null,null,true);
      },30000);
    },
    close(){
      if(refreshTimer)clearInterval(refreshTimer);
      generation++;reading++;cancelAnimationFrame(flight);walkAnimation?.cancel();walkAnimation=null;
      ready=busy=false;field.readOnly=false;post.textContent=t[endpoint?4:16];pointers.clear();
      sheet.hidden=true;dialog.close();door.focus({preventScroll:true});
    }
  };
})();
