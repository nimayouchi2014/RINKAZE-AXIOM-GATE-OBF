export default function handler(req, res) {
  const ua = (req.headers['user-agent'] || '').toLowerCase();
  const isBrowser = ua.includes('mozilla') || ua.includes('chrome') || ua.includes('safari');
  const isExecutor = ua.includes('【entity-roblox¦canonical_name=Roblox】') || ua.includes('【entity-delta¦canonical_name=Delta】') || ua.includes('http');

  // Agar browser se khola to FAKE code do
  if (isBrowser && !isExecutor) {
    const newId = Math.random().toString(36).slice(2, 10);
    const fake = `-- RINKAZE PREMIUM LOADER\nlocal sand = "fake_data_123"\nlocal a = 12345\nprint("Loading...")\n-- Next: loadstring(game:HttpGet("https://rinkaze-gate.vercel.app/load?id=${newId}"))()`;
    res.setHeader('Content-Type', 'text/plain');
    return res.send(fake);
  }

  // Agar executor se load kiya to REAL Gate 2 do
  const real = `-- YAHAN TERA REAL GATE 2 CODE AYEGA`;
  res.setHeader('Content-Type', 'text/plain');
  return res.send(real);
}
