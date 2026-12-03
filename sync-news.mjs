import fs from 'node:fs';
import {decorateNewsHome, newsManifest} from './news.mjs';

const root = new URL('.', import.meta.url);
const homeUrl = new URL('index.html', root);
const sitemapUrl = new URL('sitemap.xml', root);
const newsUrl = new URL(newsManifest[0].file, root);
const current = url => fs.existsSync(url) ? fs.readFileSync(url, 'utf8') : null;
const writeChanged = (url, before, after) => {
  if (before === after) return;
  fs.writeFileSync(url, after);
  console.log('Updated '+url.pathname.split('/').at(-1));
};

const home = current(homeUrl);
const sitemap = current(sitemapUrl);
const news = current(newsUrl);
const generated = current(new URL('dist/'+newsManifest[0].file, root));
if (!home || !sitemap || !generated || !sitemap.includes('</urlset>')) throw new Error('Build, verify and check out the public HTML before syncing News');
const href = '<loc>'+newsManifest[0].url+'</loc>';
const updatedSitemap = sitemap.includes(href) ? sitemap : sitemap.replace('</urlset>','<url>'+href+'</url></urlset>');
const updatedHome = decorateNewsHome(home);
writeChanged(homeUrl, home, updatedHome);
writeChanged(newsUrl, news, generated);
writeChanged(sitemapUrl, sitemap, updatedSitemap);
