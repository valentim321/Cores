// Uses Vercel KV. Set KV_REST_API_URL and KV_REST_API_TOKEN in Vercel dashboard.
import { kv } from '@vercel/kv';

const COLORS = ["Vermelho","Azul","Verde","Amarelo","Roxo","Laranja","Rosa","Marrom"];

export default async function handler(req, res) {
  let db = await kv.get('colors') || {};

  if (req.method === 'POST') {
    const { name } = req.body;
    if (!db[name]) {
      const used = Object.values(db);
      const available = COLORS.filter(c => !used.includes(c));
      if (available.length === 0) return res.status(400).json({ error: "Sem cores disponíveis" });
      const color = available[Math.floor(Math.random()*available.length)];
      db[name] = color;
      await kv.set('colors', db);
    }
    return res.json(db);
  }

  return res.json(db);
}
