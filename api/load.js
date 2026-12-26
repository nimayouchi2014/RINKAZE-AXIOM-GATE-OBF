export default function handler(req, res) {
  const id = req.query.id || 'RZK-LOOP';
  const key = req.query.k || '';

  if (key === 'Princetuktuk78620132014') {
    const real = `loadstring(game:HttpGet("https://cdn.luaprotect.dev/u/b38034/njORR0rWavvvBnUO"))()`;
    res.setHeader('Content-Type', 'text/plain');
    return res.send(real);
  }

  const newId = 'RZK-' + Math.random().toString(36).slice(2, 7).toUpperCase();
  const nextLink = 'https://rinkaze-axiom-gate-obf.vercel.app/api/load?id=' + newId;
  const codes = [];
  for (let i = 0; i < nextLink.length; i++) codes.push(nextLink.charCodeAt(i));
  const fake = '-- OBFUSCATED BY RINKAZE\nlocal _0xA1 = string.char(' + codes.join(',') + ')\nlocal _0xB2 = game:HttpGet(_0xA1)\nloadstring(_0xB2)()\n-- fake sand trace ' + newId;
  res.setHeader('Content-Type', 'text/plain');
  return res.send(fake);
}
