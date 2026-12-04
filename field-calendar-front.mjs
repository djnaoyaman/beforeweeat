const css='<link rel="stylesheet" href="field-calendar-front.css?v=1">';
const slot='<section class="intro" id="about">';
const fragment=`<section class="field-note" id="field-calendar-entry" aria-labelledby="field-note-title"><a href="events.html"><span class="field-note-mark" aria-hidden="true"><svg width="76" height="70" viewBox="0 0 76 70" fill="none" stroke="currentColor" stroke-width="1.25"><rect x="6" y="12" width="48" height="46" rx="2"/><path d="M17 6v13M43 6v13M6 25h48M15 34h27m-27 9h13m-13 9h9M38 62c2-13 11-24 28-28-2 15-11 24-28 28Zm0 0c-2-11-7-15-17-16 1 10 7 15 17 16Zm0 0 13-13"/></svg></span><div><p lang="en">FIELD CALENDAR</p><h2 id="field-note-title">見に行ける食の現場</h2><p>見学、学ぶ会、食品の寄付。日付と地域から、食卓の向こうへ。</p></div><span class="field-note-cta">予定を見る <span aria-hidden="true">↗</span></span></a></section>`;
export function decorateFieldCalendarHome(html){
 if(html.includes('id="field-calendar-entry"'))return html;
 if(html.split(slot).length!==2||html.split('</head>').length!==2)throw Error('Expected a single home event insertion point.');
 return html.replace('</head>',css+'</head>').replace(slot,fragment+'\n'+slot);
}
