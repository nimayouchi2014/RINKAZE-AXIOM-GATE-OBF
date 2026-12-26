export default async function handler(req, res) {
  const id = req.query.id || 'RZK-LOOP';
  let key = req.query.k || '';
  // POST body se key nikalo - URL me key nahi hogi
  try {
    let body = req.body;
    if (typeof body === 'string') {
      if (body.startsWith('k=')) key = body.slice(2);
      else { try { key = JSON.parse(body).k || key; } catch(e){} }
    } else if (body && body.k) {
      key = body.k;
    }
  } catch(e) {}

  const FB = 'https://rinkaze-obf-db-default-rtdb.asia-southeast1.firebasedatabase.app';
  if (key) {
    try {
      const r = await fetch(FB + '/gates/' + id + '.json');
      const data = await r.json();
      if (data && data.key === key && data.code) {
        res.setHeader('Content-Type', 'text/plain');
        return res.send(data.code);
      }
    } catch(e) {}
  }

  const newId = 'RZK-' + Math.random().toString(36).slice(2, 7).toUpperCase();
  const nextLink = 'https://rinkaze-axiom-gate-obf.vercel.app/api/load?id=' + newId;
  const codes = [];
  for (let i = 0; i < nextLink.length; i++) codes.push(nextLink.charCodeAt(i));
  const fake = '-- OBFUSCATED BY RINKAZE\nlocal _0xA1 = string.char(' + codes.join(',') + ')\nlocal _0xB2 = game:HttpGet(_0xA1)\nloadstring(_0xB2)()\n-- fake sand trace ' + newId;
  res.setHeader('Content-Type', 'text/plain');
  return res.send(fake);
}
