import fs from 'node:fs';
import {siteBase} from './publication.mjs';

export const newsManifest = [{ file: 'news.html', url: siteBase + 'news.html' }];
export const newsDescription = '動物のくらし、畜産の現場、食卓につながるニュースとイベント。公的機関や主催者の案内とあわせて紹介します。';
const escape = value => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const validDate = value => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const t = Date.parse(value);
  return Number.isFinite(t) && new Date(t).toISOString().slice(0,10) === value;
};
const officialUrl = value => {
  if (typeof value !== 'string' || !/^https:\/\//.test(value)) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url : null;
  } catch { return null; }
};

export function validateNews(entries) {
  if (!Array.isArray(entries)) throw new Error('data/news.json must be an array');
  const ids = new Set(), urls = new Set();
  return entries.map((entry, i) => {
    const key = 'News entry ' + (i + 1);
    if (!entry || Array.isArray(entry) || typeof entry !== 'object') throw new Error(key + ' must be an object');
    const {id,type,verifiedOn,publishedOn,eventDate,deadlineOn,title,summary,source,url,related} = entry;
    const expectedFields = new Set(['id','type','verifiedOn','publishedOn','eventDate','deadlineOn','title','summary','source','url','related']);
    if (Object.keys(entry).some(field => !expectedFields.has(field))) throw new Error(key + ' has an unrecognized field');
    if (typeof id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || ids.has(id)) throw new Error(key + ' has invalid or duplicate id');
    if (!['news','event'].includes(type) || !validDate(verifiedOn) || (publishedOn !== undefined && (!validDate(publishedOn) || publishedOn > verifiedOn)) || (eventDate !== undefined && (type !== 'event' || !validDate(eventDate))) || (deadlineOn !== undefined && (type !== 'event' || !validDate(deadlineOn)))) throw new Error(key + ' has invalid type or date');
    if ([title,summary,source].some(value => typeof value !== 'string' || !value.trim())) throw new Error(key + ' needs a title, summary and source');
    const original = officialUrl(url);
    if (!original) throw new Error(key + ' needs an official HTTPS URL');
    const destination = original.href;
    original.hash = '';
    if (urls.has(original.href)) throw new Error(key + ' repeats another source URL');
    if (related !== undefined && (!related || Array.isArray(related) || typeof related !== 'object' || Object.keys(related).length !== 2 || typeof related.file !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*\.html$/.test(related.file) || typeof related.label !== 'string' || !related.label.trim() || !fs.existsSync(new URL(related.file, import.meta.url)))) throw new Error(key + ' needs a valid related page and label');
    ids.add(id);
    urls.add(original.href);
    return {id,type,verifiedOn,publishedOn,eventDate,deadlineOn,title,summary,source,url:destination,related};
  }).sort((a,b) => b.verifiedOn.localeCompare(a.verifiedOn) || (b.publishedOn||'').localeCompare(a.publishedOn||'') || a.id.localeCompare(b.id));
}
export const newsEntries = validateNews(JSON.parse(fs.readFileSync(new URL('data/news.json', import.meta.url), 'utf8')));

const time = date => '<time datetime="'+date+'">'+date.replace(/^(\d{4})-(\d{2})-(\d{2})$/,(_,y,m,d)=>y+'年'+Number(m)+'月'+Number(d)+'日')+'</time>';
const newsList = (entries, preview) => {
  if (!entries.length) return '<p class="bwe-news__empty">確認できたニュースやイベントを、こちらで紹介します。</p>';
  if (preview) return '<ul class="bwe-news__list">'+entries.map(({id,type,publishedOn,eventDate,deadlineOn,verifiedOn,title})=>
    '<li><p class="bwe-news__meta"><strong>'+(type==='event'?'イベント':'ニュース')+'</strong> '+(deadlineOn?'締切 '+time(deadlineOn):time(eventDate||publishedOn||verifiedOn))+'</p>'+
    '<h3><a class="bwe-news__item-link" href="news.html#news-'+id+'">'+escape(title)+'<span aria-hidden="true">＋</span></a></h3></li>').join('')+'</ul>';
  const heading = 'h2';
  return '<ul class="bwe-news__list">'+entries.map(({id,type,verifiedOn,publishedOn,eventDate,deadlineOn,title,summary,source,url,related}) =>
    '<li'+(preview?'':' id="news-'+id+'"')+'><p class="bwe-news__meta"><strong>'+ (type==='event'?'イベント':'ニュース')+'</strong>'+
    (publishedOn?' <span>発表 '+time(publishedOn)+'</span>':'')+(eventDate?' <span>開催 '+time(eventDate)+'</span>':'')+(deadlineOn?' <span>締切 '+time(deadlineOn)+'</span>':'')+
    ' <span>確認 '+time(verifiedOn)+'</span></p><'+heading+'>'+escape(title)+'</'+heading+'><p>'+escape(summary)+'</p>'+
    '<a class="bwe-news__source" href="'+escape(url)+'">'+escape(source)+'の公式情報を読む</a>'+(related ? '<p><a href="'+escape(related.file)+'">'+escape(related.label)+'</a></p>' : '')+'</li>').join('')+'</ul>';
};
export const newsAssets = '<link rel="stylesheet" href="news.css?v=editorial-20261204"><script src="site-update.js" defer></script>';
const siteUpdateMarkup = '<p class="bwe-news__updated" data-site-updated hidden>サイト最終更新：<time></time></p>';
export const newsPreview = '<section class="bwe-news bwe-news--preview" id="news" aria-labelledby="bwe-news-heading"><div class="bwe-news__intro-copy"><p class="bwe-news__kicker" lang="en">NEWS &amp; EVENTS</p><h2 id="bwe-news-heading">食卓のたより。</h2><p class="bwe-news__intro">動物のくらしや、食べものが届くまで。今日の食卓につながる動きを拾います。</p></div><div class="bwe-news__main">'+newsList(newsEntries.slice(0,3),true)+'<p class="bwe-news__actions"><a href="news.html">ニュース・イベント一覧へ<span aria-hidden="true">＋</span></a></p>'+siteUpdateMarkup+'</div></section>';

export function decorateNewsHome(html) {
  const previewPattern = /<section class="bwe-news bwe-news--preview" id="news"[^>]*>[\s\S]*?<\/section>\n?/;
  const oldAssets = /<link rel="stylesheet" href="news\.css(?:\?[^"]*)?"><script src="site-update\.js" defer><\/script>/;
  const closing = '<section class="closing"';
  const school = '<div class="school-entry">';
  const menu = '動きをひかえめにする</button>';
  const link = '<a href="news.html">News</a>';
  if (!html.includes('</head>') || !html.includes(closing) || !html.includes(school) || !html.includes(menu)) throw new Error('News homepage anchors changed; inspect before publishing');
  html = oldAssets.test(html) ? html.replace(oldAssets, newsAssets) : html.replace('</head>', newsAssets+'</head>');
  html = html.replace(school+link, school);
  if (!html.includes(menu+link)) html = html.replace(menu, menu+link);
  return html.replace(previewPattern,'').replace(closing, () => newsPreview+'\n'+closing);
}

export function renderNewsPage({meta,write}) {
  const title = 'News｜Before We Eat';
  write('news.html','<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+'</title>'+meta(title,newsDescription,'news.html')+'<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&amp;family=Noto+Sans+JP:wght@400;600&amp;family=Noto+Serif+JP:wght@600&amp;display=swap" rel="stylesheet">'+newsAssets+'</head><body class="bwe-news-page"><header class="bwe-news-page__nav"><a href="./"><img src="logo.webp" alt="Before We Eat トップへ" width="2172" height="724"></a><nav aria-label="サイト案内"><a href="./">トップ</a><a href="start.html">すべての目次</a><a href="news.html" aria-current="page">News</a></nav></header><main class="bwe-news bwe-news--archive"><p class="bwe-news__kicker" lang="en">NEWS &amp; EVENTS</p><h1>食卓のたより。</h1><p class="bwe-news__intro">'+newsDescription+'</p>'+siteUpdateMarkup+newsList(newsEntries,false)+'<p class="bwe-news__actions"><a href="./">トップへ戻る</a></p></main></body></html>\n');
}
