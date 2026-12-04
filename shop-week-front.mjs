export const shopWeekPage = 'shop-week.html';
const slot = '<section class="intro" id="about">';
const link = '<link rel="stylesheet" href="front-practice.css?v=shop-2">';
const practice = '<section class="bwe-practice" id="food-in-practice" aria-labelledby="food-in-practice-title"><a class="bwe-practice__feature" href="shop-week.html"><div class="bwe-practice__text"><p class="bwe-practice__kicker">仕入れを体験する</p><h2 id="food-in-practice-title">余らせない店の一週間。</h2><p>予約と天気を見て、きょう棚に並べるお弁当の数を決めてみる。</p><span class="bwe-practice__cta">店の帳簿を開く <span aria-hidden="true">↗</span></span></div><img class="bwe-practice__art" src="shop-front-pencil.webp?v=restaurant-3" alt="" width="1200" height="800" loading="lazy"></a></section>';
export function decorateShopWeekHome(html) {
  if (html.includes('id="food-in-practice"')) return html;
  if (html.split(slot).length !== 2) throw new Error('Missing or ambiguous early editorial slot');
  return html.replace('</head>', link+'</head>').replace(slot, practice+'\n'+slot);
}
