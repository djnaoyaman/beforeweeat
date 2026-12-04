'use strict';
(() => {
const week=[
['月','晴れの予報。昼休みに近所で工事がある。作業の人がこちらまで買いに来るかはわからない。',3,9,7,'昼休み、工事帰りの人が何人か店に寄った。'],
['火','昼から雨の予報。昨日来た人が今日も来るとは限らない。',2,4,6,'昼に強い雨。通りで足を止める人は少なかった。'],
['水','くもりの予報。商店街の向かいの店は定休日。いつもの人の流れとは少し違う。',4,6,6,'近所の会社から、昼休みに数人がまとまって来た。'],
['木','風が強い予報。朝のうちに予約の電話が続いた。',7,5,5,'取り置きの受け取りは夕方に集中。予約なしの客足はおだやかだった。'],
['金','晴れの予報。駅前で夕方に小さな催しがある。帰り道にこの通りを使うかはわからない。',3,12,8,'駅前の催しが終わってから、帰り道の人たちが店に寄った。'],
['土','朝は小雨、午後に晴れる予報。公園の集まりは昼まで開催が決まらない。',5,7,8,'午後に公園の集まりが始まった。晴れ間は予想より短かった。'],
['日','朝から晴れの予報。公園には出店もあり、そこで昼を食べる人もいそうだ。',2,5,7,'お昼どきはにぎやかだったけれど、公園側で食べる人が多かった。']];
const $=id=>document.getElementById(id), input=$('quantity');
const el=(tag,copy)=>{const node=document.createElement(tag);if(copy!==undefined)node.textContent=copy;return node};
let day=0, phase='order';const records=[];
function days(){ $('days').replaceChildren(...week.map(([name],i)=>{const node=el('li',name);node.append(el('span',i<records.length?'記帳済':i===day?'今日':'未記帳'));if(phase!=='done'&&i===day)node.setAttribute('aria-current','step');return node})); }
function limits(){ $('minus').setAttribute('aria-disabled',String(input.valueAsNumber<=Number(input.min)));$('plus').setAttribute('aria-disabled',String(input.valueAsNumber>=Number(input.max))); }
function adjust(amount){const min=Number(input.min),max=Number(input.max);input.value=Math.max(min,Math.min(max,Number.isFinite(input.valueAsNumber)?input.valueAsNumber+amount:min));limits()}
function order(doFocus){const [name,clue,reserved,,guess]=week[day];$('today').textContent=name+'曜日';$('conditions').textContent=clue;$('bookings').textContent=reserved;input.min=reserved;input.value=reserved+guess;$('quantity-help').textContent='予約分を含め、'+reserved+'〜24個から選びます。';limits();$('decision').hidden=false;$('results').hidden=true;days();if(doFocus)$('today').focus()}
function row(label,cells){const tr=el('tr'),head=el('th',label);head.scope='row';tr.append(head,...cells.map(n=>el('td',n)));return tr}
function ledger(){const done=phase==='done';$('ledger-body').replaceChildren(...week.map(([name],i)=>row(name+'曜',records[i]??['—','—','—','—'])));$('ledger-total').replaceChildren(row(done?'一週間':'ここまで',[0,1,2,3].map(i=>records.reduce((a,b)=>a+b[i],0))));$('ledger-total').hidden=!records.length;$('reset').hidden=!done;$('ledger-note').textContent=done?'一週間の記録です。残った分と足りなかった分は相殺せずに読みます。どの日なら、朝の手がかりをもう一つ増やせそうですか。':'閉店した日から記録します。横線は未記帳、0は記帳済みで該当なしです。'}
function shelf(kind,label,count){const node=el('section');node.className='shelf';node.dataset.kind=kind;const p=el('p');p.append(el('b',count),' 個');const units=el('div');units.className='units';units.setAttribute('aria-hidden','true');units.append(...Array.from({length:count},()=>el('i')));node.append(el('h4',label),p,units);return node}
$('minus').addEventListener('click',()=>adjust(-1));$('plus').addEventListener('click',()=>adjust(1));input.addEventListener('input',limits);
$('order').addEventListener('submit',event=>{event.preventDefault();if(phase!=='order'||!input.reportValidity())return;const [name,,reserved,walkIn,,evening]=week[day];const bought=input.valueAsNumber,demand=reserved+walkIn,sold=Math.min(bought,demand),left=Math.max(0,bought-demand),short=Math.max(0,demand-bought);records.push([bought,sold,left,short]);phase='result';ledger();days();$('result-title').textContent=name+'曜日の閉店';$('actual').textContent=evening+' 買い手が求めた数は、予約 '+reserved+' 個＋店頭で '+walkIn+' 個。あわせて '+demand+' 個だった。';$('shelves').replaceChildren(shelf('sold','売れた',sold),shelf('left','残った',left),shelf('short','足りなかった',short));$('result-caption').textContent=left?'棚に '+left+' 個が残った。その後の行き先は、この帳簿では決めない。':short?'棚は空になった。それでも、渡せなかったお弁当が '+short+' 個あった。':'この日は、買いたい人にすべて渡った。同じ数を仕入れても、明日も同じとは限らない。';$('advance').textContent=day===6?'一週間の帳簿を読む ↓':week[day+1][0]+'曜日へ →';$('decision').hidden=true;$('results').hidden=false;$('result-title').focus()});
$('advance').addEventListener('click',()=>{if(phase!=='result')return;if(day===6){phase='done';$('advance').hidden=true;days();ledger();$('ledger-title').focus()}else{phase='order';day++;order(true)}});
$('reset').addEventListener('click',()=>{day=0;phase='order';records.length=0;$('advance').hidden=false;ledger();order(true)});
$('interactive').hidden=false;order(false);ledger();
})();
