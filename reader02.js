const appleSongPages={
  "0": {
    "id": "1671007682",
    "artist": "Pascal Rogé"
  },
  "72": {
    "id": "1434916384",
    "artist": "Loretta Lynn"
  },
  "73": {
    "id": "1810905304",
    "artist": "Lorde"
  },
  "75": {
    "id": "1810905316",
    "artist": "Lorde"
  }
};
// Episode 02 — the original reference numbers stay stable across topics and search.
function issueLink(parent, label, url) {
  const a=put(parent,'a','source-link',label);
  a.href=url;
  a.target='_blank';
  a.rel='noopener noreferrer';
  return a;
}
function appleEntry(parent,id){
  const item=issue02Sources[id];
  const track=appleSongPages[id];
  if(track){
    const player=put(parent,'div','song-entry');
    const link=issueLink(player,'','https://music.apple.com/us/song/'+track.id);
    link.className='apple-preview';
    const logo=document.createElementNS('http://www.w3.org/2000/svg','svg');
    logo.setAttribute('viewBox','0 0 24 24');
    logo.setAttribute('aria-hidden','true');
    logo.innerHTML='<path fill="currentColor" d="M9 5.2 20.2 3v12.7c0 3.8-6.3 4.7-6.3 1.1 0-1.6 1.4-2.7 4.6-3V7.2L10.7 8.8v9.1c0 3.9-6.5 4.8-6.5 1 0-1.8 1.6-2.6 4.8-3.1Z"/>';
    link.append(logo);
    put(link,'span','',locale==='en'?'Preview on Apple Music':'Apple Music 试听');
    link.setAttribute('aria-label',(locale==='en'?'Preview on Apple Music, ':'在 Apple Music 试听 ')+item.title+' · '+track.artist);
    if(id===0)put(player,'small','alt-recording',locale==='en'?'Piano by Pascal Rogé · alternate recording':'另版演奏 · Pascal Rogé');
    put(link,'i','', '↗').setAttribute('aria-hidden','true');
    link.addEventListener('click',()=>{if(active==='hormones'&&!audio.paused)audio.pause()});
  }
}
function issueTrack(entry){
  const back=put(paper.querySelector('.runhead'),'button','track-index');
  back.type='button';
  back.onclick=()=>{
    turn(0);
    paper.querySelector('[data-section="music"]').click();
  };
  appleEntry(paper.querySelector('.player-seat'),entry.citeId);
  const stack=put(paper,'section','song-notes');
  stack.lang='zh-CN';
  for(const id of entry.items[0][2])citeRow(stack,id,id===0);
}
function citeRow(parent, id, open=false) {
  const item=issue02Sources[id];
  const d=put(parent,'details','source-row');
  d.dataset.cite=id;
  const sum=put(d,'summary');
  const topic=put(sum,'span','source-title');
  const trackTitles={72:'从孕妇裙到迷你裙',73:'恋爱，还是排卵？',75:'Lorde 谈验孕时的感受',0:'本期配乐与授权'};
  put(topic,'span','',parent.classList.contains('song-notes')&&trackTitles[id]||item.title);
  put(topic,'small','',item.source);
  const more=put(d,'div','source-body');
  if(id!==1&&id!==31)put(more,'div','source-orig',(id?'['+id+']  ':'')+item.orig);
  put(more,'p','',item.note);
  const links=put(more,'div','source-links');
  if(id===0)issueLink(links,'incompetech.com','https://incompetech.com/');
  if(id===52)issueLink(links,'幸福感研究',issue02Sources[43].url);
  issueLink(links,item.label,item.url);
  if(parent.classList.contains('source-results'))appleEntry(parent,id);
  d.open=open;
  let requested=false;
  sum.addEventListener('click',()=>{requested=true});
  d.addEventListener('toggle',()=>{
    if(!requested)return;
    requested=false;
    if(!d.open||!d.isConnected||res.hidden||!enteredBook&&detail.scrollTop<detail.clientHeight*.65)return;
    const owner=matchMedia('(max-width:760px)').matches?book:d.closest('.plate,.leaf-copy');
    const rect=d.getBoundingClientRect(),area=owner.getBoundingClientRect();
    const delta=Math.min(rect.top-area.top-12, Math.max(0,rect.bottom-area.bottom+20));
    if(Math.abs(delta)>1)owner.scrollBy({top:delta,behavior:reduce.matches?'instant':'smooth'});
  });
}
function issueDirectory() {
  const section=put(paper,'section','source-index');
  section.lang='zh-CN';
  const form=put(section,'div','source-filter');
  const field=put(form,'input');
  field.type='search';
  field.autocomplete='off';
  field.spellcheck=false;
  field.maxLength=80;
  const hits=put(section,'p','match-count');
  hits.setAttribute('role','status');
  const contents=put(section,'nav','source-toc');
  contents.setAttribute('aria-label','本期引用');
  const results=put(section,'div','source-results');
  const head=paper.querySelector('.headrow');
  const home=put(head,'button','directory-back');
  home.type='button';
  const main=[
    ['书与摄影','Books & photography','萨拉·E. 希尔 · 石内都','Sarah E. Hill · Ishiuchi Miyako'],
    ['音乐与访谈','Music & interviews','Loretta Lynn · Lorde · Kevin MacLeod','Loretta Lynn · Lorde · Kevin MacLeod'],
    ['科学研究','Scientific research','月经周期、情绪与避孕选择','The cycle, mood and contraception']
  ];
  function directory(mode='',focus=false){
    const music=mode==='music',science=mode==='science',nested=music||science;
    const before=contents.dataset.mode;
    contents.dataset.mode=mode;
    const en=locale==='en';
    contents.replaceChildren();
    contents.classList.toggle('subtopics',nested);
    home.hidden=!nested;
    home.textContent=en?'All sections':'全部目录';
    head.querySelector('h3').textContent=music?(en?'Music & interviews':'音乐与访谈'):science?(en?'Scientific research':'科学研究'):(en?'Contents':locale==='cat'?'咪嗷？':'目录');
    field.placeholder=music?(en?'Search music and interviews':'搜索曲目、音乐人或访谈'):science?(en?'Search research':'搜索研究、作者或关键词'):(en?'Search all references':locale==='cat'?'喵？':'搜索全部引用');
    field.setAttribute('aria-label',locale==='cat'?'搜索引用':field.placeholder);
    contents.setAttribute('aria-label',head.querySelector('h3').textContent);
    if(nested){
      for(const [i,entry] of pages.entries()){
        if(music?entry.type!=='music':i===0||entry.type!=='sources')continue;
        const btn=put(contents,'button');
        const title=put(btn,'span','',en&&entry.en?entry.en:entry.title);
        if(music)put(title,'small','track-by',entry.artist);
        put(btn,'i','');
        put(btn,'em','',number(i+1));
        btn.onclick=()=>turn(i+1);
      }
    }else{
      for(const [i,block] of main.entries()){
        const btn=put(contents,'button','chapter-topic');
        const text=put(btn,'span');
        put(text,'strong','',block[en?1:0]);
        put(text,'small','',block[en?3:2]);
        if(i>0){
          btn.dataset.section=i===1?'music':'science';
          const sub=put(btn,'span','topic-more',i===1?(en?'4 tracks':'4 首曲目'):(en?'6 topics':'6 个主题'));
          put(sub,'i','sub-caret');
        }else put(btn,'em','',number(i+1));
        btn.onclick=i>0?()=>directory(btn.dataset.section,true):()=>turn(i+1);
      }
    }
    search();
    if(focus){
      book.scrollTop=paper.scrollTop=0;
      (nested?home:contents.querySelector('[data-section="'+before+'"]')||contents.firstElementChild).focus({preventScroll:true});
    }
  }
  home.onclick=()=>{field.value='';directory('',true)};
  section.refresh=()=>directory(contents.dataset.mode);
  function search(){
    const raw=field.value.trim();
    const q=raw.toLowerCase().replace(/\s+/g,'');
    contents.hidden=!!q;
    results.hidden=hits.hidden=!q;
    results.replaceChildren();
    if(!q)return;
    const mode=contents.dataset.mode;
    const scope=pages.filter((entry,i)=>mode==='music'?entry.type==='music':mode==='science'?i>0&&entry.type==='sources':true);
    const ids=scope.flatMap(entry=>entry.items.flatMap(leaf=>leaf[2]));
    const matching=ids.filter(id=>{
      if(/^\[?\d{1,2}\]?$/.test(q))return id===Number(q.replace(/\D/g,''));
      const {title,source,orig,note}=issue02Sources[id];
      return [title,source,orig,note,id===0?'配乐 署名 萨蒂 Satie CC BY 4.0':''].join('').toLowerCase().replace(/\s+/g,'').includes(q);
    });
    hits.textContent=locale==='en'?matching.length+' results':matching.length?'找到 '+matching.length+' 条引用':'没有找到相关引用，试试作者或作品名。';
    for(const id of matching)citeRow(results,id);
    paper.scrollTop=0;
  }
  field.addEventListener('input',search);
  field.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      e.stopPropagation();
      if(field.value){field.value='';search()}else if(!home.hidden)home.click();else field.blur();
    }
  });
  directory();
}
function issueSpread(entry){
  for(const [idx,parent] of [plate,paper].entries()){
    const [title,en,ids]=entry.items[idx];
    const column=put(parent,'section','source-column');
    column.lang='zh-CN';
    const heading=put(column,'header','source-head');
    put(heading,'small','',en).lang='en';
    put(heading,'h3','',title);
    for(const id of ids)citeRow(column,id,page===1||id===0);
  }
}
function localizeIssue02(){
  const en=locale==='en';
  book.querySelector('.source-index')?.refresh();
  const back=book.querySelector('.track-index');
  if(back)back.textContent=en?'Track list':'曲目目录';
  for(const a of book.querySelectorAll('.apple-preview')){
    a.querySelector('span').textContent=en?'Preview on Apple Music':'Apple Music 试听';
    const alternate=a.parentElement.querySelector('.alt-recording');
    if(alternate)alternate.textContent=en?'Piano by Pascal Rogé · alternate recording':'另版演奏 · Pascal Rogé';
  }
}

// Match only this episode from the show's public RSS. Nothing from the feed is injected as HTML.
const issueFeed='https://feeds.redcircle.com/20050fb2-0279-4834-9d72-3a591d5e8217';
function issueFromFeed(xml) {
  const doc=new DOMParser().parseFromString(xml,'application/xml');
  if(doc.querySelector('parsererror'))return;
  const field=(item,name)=>[...item.children].find(el=>el.localName===name&&!el.prefix);
  const itunes=(item,name)=>[...item.children].find(el=>el.localName===name&&el.prefix==='itunes')?.textContent.trim()||'';
  const candidates=[];
  for(const item of doc.querySelectorAll('channel > item')){
    const title=(field(item,'title')?.textContent||'')+' '+itunes(item,'title');
    const normalized=title.normalize('NFKC').replace(/\s+/g,'');
    const episodeNo=itunes(item,'episode');
    const subject=/(荷尔蒙|荷爾蒙|激素)/.test(normalized)&&/避孕[药藥]/.test(normalized);
    const english=/hormones?/i.test(title)&&/(birth control|contracept|the pill)/i.test(title);
    const numbered=/^(?:异维周记|異維週記)?[·|｜:：#.\-]*(?:第|ep\.?|vol\.?|no\.?)?0*2(?:期|[^\d]|$)/i.test(normalized);
    if(!subject&&!english&&!numbered&&Number(episodeNo)!==2)continue;
    if(/^(?:trailer|bonus)$/i.test(itunes(item,'episodeType'))||/预告|預告|trailer/i.test(title))continue;
    const raw=field(item,'enclosure')?.getAttribute('url')||'';
    const link=field(item,'link')?.textContent.trim()||'';
    const path=raw.match(/^https:\/\/audio\d*\.redcircle\.com\/episodes\/([a-f0-9-]{36})\/stream\.mp3(?:\?.*)?$/i);
    const alt=link.match(/^https:\/\/redcircle\.com\/shows\/20050fb2-0279-4834-9d72-3a591d5e8217\/episodes\/([a-f0-9-]{36})\/?$/i);
    const id=path?.[1]||alt?.[1];
    if(!id||!raw||id===episodes.winter.id||id===episodes.prologue.id)continue;
    const date=new Date(field(item,'pubDate')?.textContent||'');
    if(!Number.isFinite(date.getTime())||date.getTime()<=Date.UTC(2026,11,20,22,57,47))continue;
    const duration=itunes(item,'duration');
    const length=duration.split(':').reduce((n,v)=>n*60+Number(v),0);
    const stamp=date.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'}).toUpperCase();
    candidates.push({id,src:path?raw:'https://audio2.redcircle.com/episodes/'+id+'/stream.mp3',
      date:stamp,iso:date.toISOString().slice(0,10),length:length>0&&Number.isFinite(length)?Math.round(length):0,
      rank:(subject||english?4:0)+(numbered?2:0)+(Number(episodeNo)===2?1:0)});
  }
  candidates.sort((a,b)=>b.rank-a.rank||a.iso.localeCompare(b.iso));
  if(candidates.length>1&&candidates[0].rank<4&&candidates[0].rank===candidates[1].rank)return;
  return candidates[0];
}
function setEpisodeAudio(ep) {
  $('.deck').hidden=!ep.id;
  detail.classList.toggle('awaiting-audio',!ep.id);
  if(!ep.id){
    audio.removeAttribute('src');audio.load();
    return;
  }
  audio.src=ep.src||'https://audio2.redcircle.com/episodes/'+ep.id+'/stream.mp3';
  audio.setAttribute('aria-label',ep.title);
  seek.max=ep.length||1;
  const start=position[active]>=ep.length-1?0:position[active]||0;
  if(start>0)audio.currentTime=start;
  clock(start);
  if(!ep.length){$('#duration').textContent='–:–';$('.mini-length').textContent='–:–'}
}
let issueLoading=false,lastChecked=0;
async function syncIssue02(){
  if(episodes.hormones.id||issueLoading||Date.now()-lastChecked<60000)return;
  lastChecked=Date.now();issueLoading=true;
  const ctl=new AbortController();
  const timer=setTimeout(()=>ctl.abort(),12000);
  try{
    const response=await fetch(issueFeed,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:ctl.signal});
    if(!response.ok)return;
    const found=issueFromFeed(await response.text());
    if(!found)return;
    Object.assign(episodes.hormones,found);
    if(active==='hormones'){
      const inBook=!res.hidden&&detail.scrollTop>0;
      setEpisodeAudio(episodes.hormones);
      if(inBook)detail.scrollTop=panel.offsetHeight;
      dock();
    }
    applyLanguage();
  }catch{/* The reference issue remains available with a slow or unavailable RSS host. */}
  finally{clearTimeout(timer);issueLoading=false}
}
function watchIssue02(){
  syncIssue02();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncIssue02()});
  const refresh=setInterval(()=>{
    if(episodes.hormones.id){clearInterval(refresh);return}
    if(!document.hidden)syncIssue02();
  },300000);
}
