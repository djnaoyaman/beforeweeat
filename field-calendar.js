(()=>{
 const by=id=>document.getElementById(id), form=document.querySelector('.fc-filter');if(!form)return;
 const cards=[...document.querySelectorAll('[data-field-event]')];
 const baseline=Date.parse(by('fc-verified').dateTime+'T00:00:00+09:00'), DAY=86400000;
 const localDate=t=>new Date(t+9*3600000).toISOString().slice(0,10);
 function update(){
  const now=Math.max(Date.now(),baseline), period=form.elements.period.value;
  const limit=/^(7|30)$/.test(period)?localDate(now+(Number(period)-1)*DAY):null;
  const next=[], prev=[];
  for(const card of cards){
   const {region,category,status,deadline}=card.dataset;
   const sessions=[...card.querySelectorAll('[data-session]')];
   const future=sessions.filter(s=>Date.parse(s.dataset.end)>now);
   const reason=status==='cancelled'?'中止':!future.length?'開催終了':status==='closed'?'募集終了':deadline&&Date.parse(deadline)<now?'申込締切':null;
   const shown=future[0]||sessions.at(-1), date=shown.dataset.start.slice(0,10);
   card.querySelector('[data-event-status]').textContent=reason||(status==='reservation'?'要予約':'当日参加');
   card.querySelector('[data-date-month]').textContent=Number(date.slice(5,7));
   card.querySelector('[data-date-day]').textContent=Number(date.slice(8,10));
   card.querySelector('[data-date-year]').textContent=date.slice(0,4);
   for(const s of sessions)s.querySelector('[data-session-ended]').hidden=Date.parse(s.dataset.end)>now;
   const pass=(!form.elements.region.value||region===form.elements.region.value)&&(!form.elements.category.value||category===form.elements.category.value);
   card.hidden=!(pass&&(period==='archive'?!!reason:!limit||(!reason&&future.some(s=>s.dataset.start.slice(0,10)<=limit))));
   (reason?prev:next).push({card,date:shown.dataset.start});
  }
  const sort=(a,b)=>a.date.localeCompare(b.date)||a.card.id.localeCompare(b.card.id);
  for(const [target,entries] of [[by('fc-upcoming-list'),next.sort(sort)],[by('fc-archive-list'),prev.sort((a,b)=>sort(b,a))]]){
   entries.forEach(({card},i)=>{if(target.children[i]!==card)target.insertBefore(card,target.children[i]||null);});
  }
  const a=next.filter(x=>!x.card.hidden).length,b=prev.filter(x=>!x.card.hidden).length;
  by('fc-upcoming').hidden=period==='archive';by('fc-archive').hidden=!b&&period!=='archive';by('fc-empty').hidden=!!a||period==='archive';
  const label=period==='archive'?(b?'終了した行事 '+b+'件':'条件に合う終了済みの行事はありません。'):'予定 '+a+'件'+(b?'・終了した行事 '+b+'件':'');
  if(by('fc-results').textContent!==label)by('fc-results').textContent=label;
 }
 form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('change',update);form.addEventListener('reset',()=>setTimeout(update,0));
 update();form.hidden=false;by('fc-results').hidden=false;
 window.addEventListener('pageshow',update);document.addEventListener('visibilitychange',()=>{if(!document.hidden)update();});
 window.setInterval(()=>{if(!document.hidden)update();},60000);
})();
