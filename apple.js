// Apple Music song, album-track and shared embed URLs.
function applePlayerUrl(input) {
  try {
    const url = new URL(input);
    if (!['music.apple.com', 'embed.music.apple.com'].includes(url.hostname)) return '';
    const parts = url.pathname.split('/').filter(Boolean);
    const country = parts[0]?.toLowerCase();
    const id = parts.at(-1);
    if (!/^[a-z]{2}$/.test(country) || !/^\d+$/.test(id)) return '';
    const track = url.searchParams.get('i');
    const base = 'https://embed.music.apple.com/' + country;
    if (parts[1] === 'song') return base + '/song/' + id + '?theme=light';
    if (parts[1] === 'album' && /^\d+$/.test(track)) {
      return base + '/album/' + id + '?i=' + track + '&theme=light';
    }
  } catch {}
  return '';
}
function makeApplePlayer(url, title) {
  const frame = document.createElement('iframe');
  frame.title = 'Apple Music · ' + title;
  frame.src = applePlayerUrl(url);
  frame.allow = 'autoplay *; encrypted-media *; fullscreen *; clipboard-write';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.className = 'apple-player';
  return frame;
}