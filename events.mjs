import fs from 'node:fs';
const base='https://djnaoyaman.github.io/beforeweeat/';
export const eventsManifest=[{file:'events.html',url:base+'events.html'}];
export const eventAssets=['field-calendar.css','field-calendar.js'];
const regions={hokkaido:'北海道',tohoku:'東北',kanto:'関東',chubu:'中部',kinki:'近畿',chugoku:'中国',shikoku:'四国',kyushu:'九州・沖縄'};
const categories={'food-drive':'食品を寄付',visit:'農場・現場見学',learn:'食育・ワークショップ',welfare:'動物福祉',market:'買い物・マルシェ'};
const h=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const day=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
const clock=t=>typeof t==='string'&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t);
const text=s=>typeof s==='string'&&s.trim().length>0;
const url=s=>{try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}};
const stamp=(d,t)=>d+'T'+t+':00+09:00';
const long=d=>d.slice(0,4)+'年'+Number(d.slice(5,7))+'月'+Number(d.slice(8,10))+'日';
const fmt=new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',month:'long',day:'numeric',weekday:'short'});
export function validateEvents(data){
 if(!data||!day(data.verifiedOn)||!Array.isArray(data.items))throw Error('Invalid event ledger');
 const ids=new Set();
 for(const e of data.items){
  if(!e||!text(e.id)||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.id)||ids.has(e.id))throw Error('Missing or duplicate event ID');
  ids.add(e.id);
  if(!Object.hasOwn(regions,e.region)||!Object.hasOwn(categories,e.category)||![e.place,e.title,e.description,e.eligibility,e.registration].every(text))throw Error('Incomplete event '+e.id);
  if(![undefined,'reservation','closed','cancelled'].includes(e.registrationStatus))throw Error('Invalid status '+e.id);
  if(e.deadline!==undefined&&(!e.deadline||!day(e.deadline.date)||(e.deadline.time!==undefined&&!clock(e.deadline.time))))throw Error('Invalid deadline '+e.id);
  if(!Array.isArray(e.official)||!e.official.length||!e.official.every(s=>s&&text(s.name)&&url(s.url)))throw Error('Missing official source '+e.id);
  if(!Array.isArray(e.times)||!e.times.length||!e.times.every(t=>t&&day(t.date)&&clock(t.start)&&clock(t.end)&&t.start<t.end&&text(t.venue)))throw Error('Invalid local times '+e.id);
  const sessions=e.times.map(t=>stamp(t.date,t.start));if(sessions.some((s,i)=>i>0&&s<=sessions[i-1]))throw Error('Duplicate or out of order sessions '+e.id);
 }
 return data;
}
const opts=(map,first)=>'<option value="">'+first+'</option>'+Object.entries(map).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('');
function card(e,verified){
 const status=e.registrationStatus||'walk-in', d=e.deadline;
 const future=e.times.filter(t=>t.date>=verified);
 const reason=status==='cancelled'?'中止':!future.length?'開催終了':status==='closed'?'募集終了':d&&d.date<verified?'申込締切':null;
 const representative=(future[0]||e.times.at(-1)).date;
 const sources=e.official.map(s=>'<a href="'+h(s.url)+'">'+h(s.name)+(s.name.endsWith('）')?'':'の案内')+'</a>').join('');
 const deadline=d?' <time datetime="'+(d.time?stamp(d.date,d.time):d.date)+'">'+long(d.date)+(d.time?' '+d.time:'')+'</time>':'';
 const sessions=e.times.map(t=>'<li data-session data-start="'+stamp(t.date,t.start)+'" data-end="'+stamp(t.date,t.end)+'"><time datetime="'+stamp(t.date,t.start)+'">'+fmt.format(new Date(stamp(t.date,t.start)))+' '+t.start+'</time>〜<time datetime="'+stamp(t.date,t.end)+'">'+t.end+'</time><span data-session-ended'+(t.date<verified?'':' hidden')+'>終了</span><br>'+h(t.venue)+'</li>').join('');
 return {archived:!!reason, html:'<article class="fc-card" id="'+e.id+'" data-field-event data-region="'+e.region+'" data-category="'+e.category+'" data-status="'+status+'"'+(d?' data-deadline="'+(d.time?stamp(d.date,d.time):d.date+'T23:59:59.999+09:00')+'"':'')+'><div class="fc-date" aria-hidden="true"><span data-date-month>'+Number(representative.slice(5,7))+'</span><span data-date-day>'+Number(representative.slice(8,10))+'</span><span data-date-year>'+representative.slice(0,4)+'</span></div><div class="fc-content"><p class="fc-eyebrow"><span>'+h(e.place)+'</span><span>'+categories[e.category]+'</span><strong data-event-status>'+(reason||(status==='reservation'?'要予約':'当日参加'))+'</strong></p><h3>'+h(e.title)+'</h3><p class="fc-description">'+h(e.description)+'</p><dl class="fc-details"><div><dt>開催日時・会場</dt><dd><ul>'+sessions+'</ul></dd></div><div><dt>申込・締切</dt><dd>'+h(e.registration)+deadline+'</dd></div><div><dt>対象・条件</dt><dd>'+h(e.eligibility)+'</dd></div></dl><p class="fc-sources" aria-label="公式情報">'+sources+'</p></div></article>'};
}
export function renderEventsPage({meta,write}){
 const {verifiedOn,items}=validateEvents(JSON.parse(fs.readFileSync(new URL('data/events.json',import.meta.url),'utf8')));
 const title='見に行ける食の現場｜Before We Eat', desc='食べものが食卓に届くまで、その先まで。農場の見学、食育、フードドライブなど、日本各地で参加できる行事を紹介します。';
 const cards=items.slice().sort((a,b)=>stamp(a.times[0].date,a.times[0].start).localeCompare(stamp(b.times[0].date,b.times[0].start))||a.id.localeCompare(b.id)).map(e=>card(e,verifiedOn));
 const upcoming=cards.filter(c=>!c.archived).map(c=>c.html).join(''), archived=cards.filter(c=>c.archived).map(c=>c.html).join('');
 const art='<svg class="fc-hero-art" aria-hidden="true" viewBox="0 0 300 232" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M12 158c49-17 98-23 148-14 47 7 85 6 128-1M12 184c52-16 109-20 162-13 43 7 76 8 113 1M12 211c55-11 109-13 160-6 44 5 76 7 116 2M74 154V83m-33 27 33-32 33 32m-57-2v43m45-43v39m-44-28h44m-24 34v-25h12v25M153 143c3-30 10-73 25-97m-6 24c17 0 25-7 33-20-15-2-26 7-33 20Zm-5 14c0-13-7-23-22-29 1 15 10 26 22 29Zm-3 15c17 0 27-7 40-20-16-2-28 5-40 20Zm-4 15c-1-13-9-22-23-27 2 13 10 23 23 27Z"/><circle cx="240" cy="65" r="30"/><path d="M208 109h62m-54 10h42"/></g></svg>';
 write('events.html','<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title>'+meta(title,desc,'events.html')+'<link rel="stylesheet" href="field-calendar.css"><script src="field-calendar.js" defer></script></head><body class="field-calendar"><a class="fc-skip" href="#fc-main">本文へ</a><header class="fc-header"><a href="./"><img src="logo.webp" alt="Before We Eat トップへ" width="2172" height="724"></a><nav aria-label="サイト案内"><a href="./">トップ</a><a href="news.html">News</a><a href="events.html" aria-current="page">食の現場</a></nav></header><main id="fc-main"><section class="fc-hero" aria-labelledby="fc-title"><div class="fc-hero-copy"><p class="fc-label" lang="en">FIELD CALENDAR / JAPAN</p><h1 id="fc-title">見に行ける<br>食の現場</h1><p class="fc-lede">'+desc+'</p><p class="fc-checked">公式案内の確認日：<time datetime="'+verifiedOn+'" id="fc-verified">'+long(verifiedOn)+'</time></p></div>'+art+'</section><div class="fc-shell"><form class="fc-filter" aria-label="行事を絞り込む" hidden><div><label for="fc-region">地域</label><select id="fc-region" name="region">'+opts(regions,'全国')+'</select></div><div><label for="fc-category">内容</label><select id="fc-category" name="category">'+opts(categories,'すべて')+'</select></div><div><label for="fc-period">日程</label><select id="fc-period" name="period"><option value="">すべての予定</option><option value="7">今日から7日間</option><option value="30">今日から30日間</option><option value="archive">募集・開催が終了した行事</option></select></div><button type="reset">クリア</button></form><p id="fc-results" class="fc-results" role="status" hidden></p><p class="fc-note">掲載は一部の行事です。日程の変更、空き状況、持ち物は、出かける前に主催者の案内で確認してください。日時は日本時間です。</p><section id="fc-upcoming" aria-labelledby="fc-upcoming-heading"><h2 id="fc-upcoming-heading">これからの予定</h2><p id="fc-empty"'+(upcoming?' hidden':'')+'>条件に合う予定は、現在掲載していません。</p><div class="fc-list" id="fc-upcoming-list">'+upcoming+'</div></section><section class="fc-archive" id="fc-archive" aria-labelledby="fc-archive-heading"'+(archived?'':' hidden')+'><h2 id="fc-archive-heading">募集・開催が終了した行事</h2><div class="fc-list" id="fc-archive-list">'+archived+'</div></section><p class="fc-back"><a href="news.html">Newsへ戻る</a></p></div></main><footer class="fc-footer"><a href="./">Before We Eat</a><span>ちゃんと「いただきます」。</span></footer></body></html>\n');
}
