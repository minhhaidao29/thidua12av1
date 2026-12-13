// Chạy trên Vercel. Token Upstash và mật khẩu admin chỉ nằm trong biến môi trường.
const crypto = require('crypto');
const DB = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

async function redis(...cmd) {
  const r = await fetch(DB, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(cmd) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}
const hash = s => crypto.createHash('sha256').update(String(s)).digest();

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const v = await redis('HVALS', 'hoatdong');
      return res.status(200).json({ list: v.map(x => JSON.parse(x)) });
    }
    if (req.method !== 'POST') return res.status(405).end();

    // Chặn dò mật khẩu: sai 10 lần thì khoá 10 phút
    const key = 'sai:' + String(req.headers['x-forwarded-for'] || '').split(',')[0];
    if (Number(await redis('GET', key)) >= 10) return res.status(429).end();
    let pw = '';
    try { pw = decodeURIComponent(req.headers['x-admin'] || ''); } catch {}
    const admin = process.env.ADMIN_PASSWORD;
    if (!admin || !crypto.timingSafeEqual(hash(pw), hash(admin))) {
      await redis('INCR', key);
      await redis('EXPIRE', key, 600);
      return res.status(401).end();
    }

    const { action, h, id } = req.body || {};
    if (action === 'add') {
      if (!h || !h.ten || !Array.isArray(h.ds) || !h.ds.length || h.ds.length > 50 || !Number.isFinite(h.diem)) return res.status(400).end();
      const item = {
        id: crypto.randomUUID(), tao: Date.now(), diem: h.diem,
        ten: String(h.ten).slice(0, 120), ngay: String(h.ngay || '').slice(0, 10),
        ds: h.ds.map(x => String(x).slice(0, 60)),
      };
      await redis('HSET', 'hoatdong', item.id, JSON.stringify(item));
    } else if (action === 'del') {
      await redis('HDEL', 'hoatdong', String(id));
    }
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).end();
  }
};
