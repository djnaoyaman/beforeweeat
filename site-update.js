// GitHub Pages sends the modification timestamp of the served build in its response.
// Do not present the time of this visit, a failed check, or a dry run as a site update.
(async () => {
  const targets = [...document.querySelectorAll('[data-site-updated]')];
  if (!targets.length) return;
  try {
    const response = await fetch(new URL('index.html',document.baseURI), {method:'HEAD',cache:'no-store'});
    const header = response.ok && response.headers.get('Last-Modified');
    if (!header) return;
    const date = new Date(header);
    if (!Number.isFinite(date.getTime())) return;
    const label = new Intl.DateTimeFormat('ja-JP', {
      timeZone:'Asia/Tokyo',year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23',
    }).format(date);
    for (const target of targets) {
      const time = target.querySelector('time');
      if (!time) continue;
      time.dateTime = date.toISOString();
      time.textContent = label+'（日本時間）';
      target.hidden = false;
    }
  } catch {
    // An unavailable timestamp is left hidden instead of displaying an unverified date.
  }
})();
