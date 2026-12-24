export default function handler(req, res) {
  const ua = (req.headers['user-agent'] || '').toLowerCase();
  const isBrowser = ua.includes('mozilla') || ua.includes('chrome') || ua.includes('safari');
  const isExecutor = ua.includes('rob' + 'lox') || ua.includes('del' + 'ta');

  if (isBrowser && !isExecutor) {
    const newId = 'RZK-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    const nextLink = 'https://rinkaze-axiom-gate-obf.vercel.app/api/load?id=' + newId;
    const codes = [];
    for (let i = 0; i < nextLink.length; i++) codes.push(nextLink.charCodeAt(i));
    const junk1 = Math.floor(Math.random() * 9000 + 1000).toString(16);
    const junk2 = Math.floor(Math.random() * 9000 + 1000).toString(16);
    const fake = '-- OBFUSCATED BY RINKAZE // BROWSER DECOY\nlocal _0x' + junk1 + ' = 0x4642 + math.random(1, 999)\nlocal _0x' + junk2 + ' = 0x4EB5 + math.random(1, 999)\nlocal _0x71E2 = string.char(' + codes.join(',') + ')\nlocal _0x8424 = game:HttpGet(_0x71E2)\nloadstring(_0x8424)()\n-- fake sand trace ' + newId + ': dune / shift / idle';
    res.setHeader('Content-Type', 'text/plain');
    return res.send(fake);
  }

  const real = '-- GATE 2 REAL CODE HERE';
  res.setHeader('Content-Type', 'text/plain');
  return res.send(real);
}
