export const fieldChangesPage = 'field-changes.html';
const css = '<link rel="stylesheet" href="field-changes-front.css?v=1">';
const slot = '<section class="intro" id="about">';
const markup = '<section class="field-note field-changes-entry" id="field-changes-entry" aria-labelledby="field-changes-title"><a href="field-changes.html"><span class="field-note-mark" aria-hidden="true"><svg width="76" height="70" viewBox="0 0 76 70" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M8 51h59M12 51v9m51-9v9M16 50V27l5-7h11l5 7v23M16 29h21m-14 11h8M41 50V39q4-6 10-6t10 6v11M51 42h6m6-34v21m0-21 10 5-10 5"/></svg></span><div><p lang="en">FIELD NOTES / 01</p><h2 id="field-changes-title">現場で変わったこと</h2><p>京都のスーパー10店。食べ物の期限は変えず、棚から下ろす日を変えたら。</p></div><span class="field-note-cta">事例を読む <span aria-hidden="true">↗</span></span></a></section>';
export function decorateFieldChangesHome(html) {
  if (html.includes('id="field-changes-entry"')) return html;
  if (html.split(slot).length !== 2 || html.split('</head>').length !== 2) throw Error('Expected a single field story insertion point.');
  return html.replace('</head>', css + '</head>').replace(slot, markup + '\n' + slot);
}
