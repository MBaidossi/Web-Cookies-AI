// Provided helpers: ask AI to explain these rather than rewriting them.
function setCookie(name, value, days) {
  const seconds = days * 24 * 60 * 60;
  document.cookie = name + '=' + encodeURIComponent(value) + '; Max-Age=' + seconds + '; Path=/; SameSite=Lax';
}
function getCookie(name) {
  const prefix = name + '=';
  for (const cookie of document.cookie.split(';')) {
    const item = cookie.trim();
    if (item.startsWith(prefix)) {
      try { return decodeURIComponent(item.slice(prefix.length)); }
      catch { return ''; }
    }
  }
  return '';
}
