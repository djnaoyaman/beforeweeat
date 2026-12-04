export const shopWeekPage = 'shop-week.html';
const slot = '<section class="bwe-news bwe-news--preview" id="news"';
const link = '<link rel="stylesheet" href="front-practice.css?v=shop-1">';
const practice = '<section class="bwe-practice" id="food-in-practice" aria-labelledby="food-in-practice-title"><div class="bwe-practice__layout"><div><p class="bwe-practice__kicker" lang="en">FOOD IN PRACTICE</p><h2 id="food-in-practice-title">食卓の外にも、<br>できること。</h2><p>食べ物が余る日も、足りない日も。まずは、店の棚から。</p></div><ol><li><a class="bwe-practice__item" href="shop-week.html"><span aria-hidden="true">01</span><strong>余らせない店の一週間。</strong><i aria-hidden="true"></i><p>天気と予約を見ながら、棚に並べる数を決めてみる。</p></a></li></ol></div></section>';
export function decorateShopWeekHome(html) {
  if (html.includes('id="food-in-practice"')) return html;
  if (html.split(slot).length !== 2) throw new Error('Missing or ambiguous News slot');
  return html.replace('</head>', link+'</head>').replace(slot, practice+'\n'+slot);
}
