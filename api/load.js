// api/load.js - Gate 1 Server (OBFUSCATED FAKE - ALWAYS OBFUSCATED FOR BROWSER)
// Deploy this file to Vercel. It NEVER returns 404.

function randomId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const part = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return 'RZK-' + part() + '-' + part();
}

function hex4() {
  const chars = '0123456789ABCDEF';
  return Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * 16)]).join('');
}
function charCall(s) {
  return 'string.char(' + Array.from(s).map(c => c.charCodeAt(0)).join(',') + ')';
}

// The fake code returned to a browser is ALWAYS obfuscated: _0x names,
// string.char encoding, junk lines, and a loadstring wrapper.
function makeObfuscatedFake(id) {
  const lines = [];
  lines.push("-- OBFUSCATED BY RINKAZE // BROWSER DECOY");
  for (let i = 0; i < 6; i++) {
    const j = '_0x' + hex4();
    lines.push("local " + j + " = 0x" + hex4() + " + math.random(1, 999)");
  }
  const a = "_0x" + hex4();
  const b = "_0x" + hex4();
  const c = "_0x" + hex4();
  lines.push('local ' + a + ' = ' + charCall('loadstring')); 
  lines.push('local ' + b + ' = ' + charCall('https://rinkaze-gate.vercel.app/load?id=' + id));
  lines.push("local " + c + " = game:HttpGet(" + b + ")");
  lines.push("loadstring(" + c + ")()");
  lines.push('-- fake sand trace ' + hex4() + ': dune / shift / idle');
  return lines.join('\n');
}

// TODO: replace this stub with your real storage lookup (your records API / DB).
// For now it returns null, so unknown IDs safely fall back to obfuscated fake code (never 404).
async function getRealCodeById(id) {
  // Example: const row = await db.collection('gate-links').findOne({ codeId: id });
  // return row ? row.gate2Code : null;
  return null;
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  const ua = String(req.headers['user-agent'] || '').toLowerCase();
  const isBrowser = ua.includes('mozilla') || ua.includes('chrome') || ua.includes('safari');
  const isExecutor = ua.includes('roblox') || ua.includes('delta') || ua.includes('executor') || ua.includes('httpget');

  const url = new URL(req.url, 'http://localhost');
  const id = url.searchParams.get('id');

  // No ID -> always obfuscated fake, never 404
  if (!id) {
    return res.status(200).end(makeObfuscatedFake(randomId()));
  }

  // Browser (Mozilla/Chrome/Safari) and NOT executor -> ALWAYS obfuscated fake code
  if (isBrowser && !isExecutor) {
    return res.status(200).end(makeObfuscatedFake(randomId()));
  }

  // Executor / HttpGet -> try real Gate 2 code from storage
  const realCode = await getRealCodeById(id);
  if (!realCode) {
    // Unknown ID -> obfuscated fake again, never 404, never leak real code
    return res.status(200).end(makeObfuscatedFake(randomId()));
  }
  return res.status(200).end(realCode);
};
