import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const base = 'https://djnaoyaman.github.io/beforeweeat/';
const consent = 'mina:consent:beforeweeat:v1';
const measurement = 'G-H8FLV1B8H1';
const loader = read('mina-measure.js'), bridge = read('ga4-events.js');
const scenes = JSON.parse(read('novel-data.json')).map(({id,chapter}) => ({id,chapter}));

// Offline DOM, clock and observers. Script insertions are recorded without a network request.
function fixture(route='', options={}) {
  const location = new URL(route,base);
  const subscriptions = new Map();
  function on(type,fn) {
    if (!subscriptions.has(type)) subscriptions.set(type,[]);
    subscriptions.get(type).push(fn);
  }
  const emit = (type,value={}) => (subscriptions.get(type) || []).forEach(fn => fn(value));
  const node = () => ({
    children:[], setAttribute(k,v){this[k]=v;}, append(...xs){this.children.push(...xs);},
    addEventListener(type,fn){this[type]=fn;}, focus(){}
  });
  let time = 0, next = 0;
  const timers = new Map();
  const schedule = (fn,ms) => { timers.set(++next, {fn,at:time+ms}); return next; };
  const cancel = id => timers.delete(id);
  function tick(ms) {
    time += ms;
    for (const [id,t] of timers) if (t.at <= time) { cancel(id); t.fn(); }
  }
  const observers = new Map();
  class IntersectionObserver {
    constructor(run){this.run=run;}
    observe(el){this.el=el;observers.set(el.id,this);}
    disconnect(){observers.delete(this.el.id);}
  }
  function see(id,ratio) {
    const observer = observers.get(id);
    observer?.run([{target:observer.el,isIntersecting:ratio>0,intersectionRatio:ratio}]);
  }
  const store = new Map(Object.entries({[consent]:'granted',...options.settings}));
  const localStorage = {
    getItem(key){ if (options.unavailable) throw Error('blocked'); return store.get(key) ?? null; },
    setItem(key,value){ if (options.unavailable) throw Error('blocked'); store.set(key,value); }
  };
  const scene = scenes.find(s => location.pathname.endsWith('/'+s.id+'.html'));
  const panel = node(), scripts = [], resume = node();
  const input = {...node(),id:location.pathname.endsWith('field-cases.html')?'field-query':'catalog-query'};
  const count = {textContent:'4件'};
  const document = {
    visibilityState:'visible',cookie:options.cookie || '',prerendering:options.prerendering,
    querySelector(s) {
      if (s === '[data-mina-consent]') return panel;
      if (s === 'main') return {querySelector:() => ({id:'main'})};
      if (s === '#count, #field-count') return count;
      if (s === '#novel.novel-banner' && location.pathname === '/beforeweeat/') return {id:'promo'};
      return null;
    },
    querySelectorAll(s) {
      if (s === '[data-resume-link]') return [resume];
      if (s === '#catalog-query, #field-query') return [input];
      return [];
    },
    getElementById:id => id === 'novel-navigation' ? {textContent:JSON.stringify(scenes)} : {id},
    body:{dataset:{scene:scene?.id},classList:{contains:() => !scene}},
    head:{appendChild:script => scripts.push(script)},createElement:node,
    addEventListener:on,removeEventListener(type,fn){subscriptions.set(type,(subscriptions.get(type)||[]).filter(f => f!==fn));}
  };
  const window = {...options.flags,addEventListener:on,setTimeout:schedule,clearTimeout:cancel,IntersectionObserver};
  window.self = window;
  window.top = options.framed ? {} : window;
  const context = vm.createContext({window,document,location,navigator:options.navigator||{},URL,URLSearchParams,
    localStorage,sessionStorage:{getItem(){return null;}},IntersectionObserver,clearTimeout:cancel});
  for (const script of [loader,bridge,loader,bridge]) vm.runInContext(script,context);
  const sent = () => Array.from(window.dataLayer||[]).filter(args => args[0] === 'event');
  const click = label => panel.children[1].children.find(e => e.textContent === label).click();
  function select(href,download=false) {
    const link = {href,hasAttribute:() => download,closest:s => s === 'main'};
    emit('click',{target:{closest:s => s === 'a[href]' ? link : null}});
  }
  return {scripts,window,document,sent,store,emit,click,tick,see,select,input,count,resume};
}

test('one clean view for every canonical, unique IDs, index aliases and explicit destination', () => {
  const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(x => x[1]);
  const ids = new Set();
  for (const url of urls) {
    let id;
    for (const path of url.endsWith('/') ? [url,url+'index.html'] : [url]) {
      const f = fixture(path+'?token=secret#answer');
      f.emit('storage'); f.emit('pageshow'); f.emit('popstate'); f.emit('hashchange');
      assert.equal(f.scripts.length,1);
      assert.equal(f.scripts[0].src,'https://www.googletagmanager.com/gtm.js?id=GTM-5C8NB8QH');
      assert.equal(f.window.dataLayer.find(x => x[0]==='set')[1].send_page_view,false);
      assert.equal(f.sent().length,1);
      const [,name,p] = f.sent()[0];
      assert.equal(name,'page_view');
      assert.equal(p.page_location,url);
      assert.equal(p.page_referrer,'');
      assert.equal(p.site_id,'beforeweeat');
      assert.equal(p.site_category,'culture');
      assert.equal(p.send_to,measurement);
      assert.doesNotMatch(JSON.stringify(p),/secret|answer|token/);
      if (id) assert.equal(p.content_id,id);
      id = p.content_id;
    }
    ids.add(id);
  }
  assert.equal(ids.size,urls.length);
});

test('excluded pages, private visits, disabled analytics and storage failures bind no observers', () => {
  for (const [route,options] of [
    ['top.html'],['404.html'],['unpublished.html'],['http://localhost/beforeweeat/'],
    ['?preview=1'],['#debug'],['?gtm_debug=1'],['?mina_no_track=1'],['?mina_internal=1'],
    ['',{framed:true}],['',{navigator:{webdriver:true}}],['',{navigator:{globalPrivacyControl:true}}],
    ['',{navigator:{doNotTrack:'1'}}],['',{unavailable:true}],['',{cookie:'mina_internal=1'}],
    ['',{settings:{analytics_consent:'denied'}}],['',{settings:{'mina:production':'1'}}],
    ['',{settings:{'mina:opt-out':'1'}}],['',{flags:{['ga-disable-'+measurement]:true}}],
    ['',{flags:{'ga-disable-G-HBPDX2M5HR':true}}],['',{flags:{gtag:true}}]
  ]) {
    const f = fixture(route,options);
    assert.equal(f.scripts.length,0,route);
    assert.equal(f.sent().length,0);
    assert.equal(f.input.input,undefined);
    assert.equal(f.window.__bweEventsBound,undefined);
  }
});

test('no observation before consent, no replay, withdrawal and script failure stop collection', () => {
  for (const action of ['deny','storage','error']) {
    const f = fixture('',{settings:{[consent]:'denied'}});
    const reveal = () => f.emit('bwe:animal-revealed',{detail:{animal:'cow',interaction:'pointer',x:914}});
    reveal(); f.see('promo',1); f.tick(30000);
    assert.equal(f.input.input,undefined);
    assert.equal(f.scripts.length,0);
    assert.equal(f.sent().length,0);
    f.click('許可する');
    assert.equal(f.sent().length,1);
    f.see('promo',0.5); f.tick(999);
    assert.equal(f.sent().length,1);
    f.tick(1); reveal();
    f.emit('bwe:detail-opened',{detail:{id:'care'}});
    assert.deepEqual(f.sent().map(e=>e[1]),['page_view','bwe_novel_promo_view','bwe_animal_reveal','bwe_detail_view']);
    if (action==='deny') f.click('許可しない');
    if (action==='storage') {f.store.delete(consent);f.emit('storage');}
    if (action==='error') f.scripts[0].onerror();
    reveal();
    assert.equal(f.sent().length,4);
    assert.equal(f.window['ga-disable-'+measurement],true);
    assert.doesNotMatch(JSON.stringify(f.sent()),/914/);
  }
});

test('cut to recipe, visible reading time, print button, and excluded links', () => {
  const f = fixture('loin.html');
  assert.match(read('loin.html'),/href="pork-cutlet.html"/);
  f.see('main',0.5); f.tick(4000);
  f.document.visibilityState='hidden'; f.emit('visibilitychange'); f.tick(4000);
  f.document.visibilityState='visible'; f.emit('visibilitychange'); f.tick(4999);
  assert.equal(f.sent().length,1);
  f.tick(1); f.see('main',1); f.tick(5000);
  f.select('https://example.org/a.html'); f.select('pork-cutlet.html',true);
  f.select('worksheet-pork.pdf'); f.select('#main'); f.select('private.html');
  f.select('pork-cutlet.html?secret=x#answer');
  f.emit('click',{target:{closest:s => s === '[data-print]'}});
  assert.deepEqual(f.sent().map(e=>e[1]),['page_view','bwe_core_view','select_content','bwe_print_request']);
  assert.equal(f.sent()[0][2].content_group,'cut');
  assert.equal(f.sent()[2][2].content_id,'pork-cutlet.html');
  assert.equal(fixture('pork-cutlet.html').sent()[0][2].content_group,'recipe');
  assert.doesNotMatch(JSON.stringify(f.sent()),/secret|answer|private/);
});

test('field records and search send only approved IDs and coarse buckets', () => {
  for (const route of ['start.html','field-cases.html']) {
    const f = fixture(route);
    if (route==='field-cases.html') {
      for (const id of ['private','record-80','record-79']) f.emit('toggle',{target:{matches:()=>true,closest:()=>({id})}});
      assert.equal(f.sent().length,2);
      assert.equal(f.sent()[1][2].bwe_case_id,'record-79');
    }
    for (const [count,bucket] of [[0,'zero'],[1,'one'],[5,'two_to_ten'],[178,'eleven_plus']]) {
      f.input.value='private'; f.count.textContent=count+'件';
      f.input.input(); f.tick(999); f.input.input(); f.tick(1000);
      assert.equal(f.sent().at(-1)[2].bwe_result_count,bucket);
    }
    assert.equal(f.sent().filter(e=>e[1]==='bwe_search_results').length,4);
    assert.doesNotMatch(JSON.stringify(f.sent()),/private|178/);
    assert.equal(f.window.minaTrack('page_view'),false);
    assert.equal(f.window.minaTrack('unknown'),false);
  }
});

test('all novel scenes have timed reading, scene end and resume, with no duplicate landing event', () => {
  const landing = fixture('ninzuubun/');
  landing.resume.click();
  assert.deepEqual(landing.sent().map(e=>e[1]),['page_view','bwe_novel_resume']);
  for (const {id} of scenes) {
    const f = fixture('ninzuubun/'+id+'.html');
    f.see('prose',0.1); f.tick(9999); f.see('prose',0.09); f.tick(1000);
    assert.equal(f.sent().length,1);
    f.see('prose',0.1); f.tick(10000); f.see('prose',1); f.tick(10000);
    f.see('scene-end',0.1); f.tick(5000);
    assert.deepEqual(f.sent().map(e=>e[1]),['page_view','bwe_novel_read','bwe_novel_scene_end']);
    assert.equal(f.sent()[1][2].bwe_scene_id,id);
    assert.equal(f.sent()[2][2].is_final_scene,id==='one-bean');
  }
});
