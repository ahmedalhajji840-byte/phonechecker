// api/phones.js
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  
  const KEY = "f9f70e556ce30e22c00ae9a2b63de98241ff2c73";
  const name = req.query.name || "Samsung";
  
  try {
    const url = `https://api.mobileapi.dev/devices/search/?name=${encodeURIComponent(name)}&limit=20&key=${KEY}`;
    const r = await fetch(url);
    const data = await r.json();
    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
