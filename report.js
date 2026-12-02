// Fetches a FACTS report page for the browser (browsers can't read it directly).
// Locked to https://*.factsmgt.com so it can't be used as an open proxy.
exports.handler = async (event) => {
  try {
    const u = new URL((event.queryStringParameters || {}).url || '');
    const ok = h => h === 'factsmgt.com' || h.endsWith('.factsmgt.com');
    if (u.protocol !== 'https:' || !ok(u.hostname)) return { statusCode: 400, body: 'Only FACTS links are allowed.' };
    const r = await fetch(u, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36', 'accept': 'text/html,application/xhtml+xml', 'accept-language': 'en-US,en;q=0.9' } });
    if (!ok(new URL(r.url).hostname)) return { statusCode: 400, body: 'Unexpected redirect.' };
    return { statusCode: r.status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }, body: await r.text() };
  } catch (e) { return { statusCode: 500, body: 'Could not fetch the report.' }; }
};
