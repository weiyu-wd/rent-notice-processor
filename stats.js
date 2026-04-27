// Vercel Serverless Function - 统计 API
// 使用 Vercel KV 存储统计数据

export default async function handler(req, res) {
  // 设置 CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 检查是否有 KV 存储
  const hasKV = process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN;

  try {
    if (req.method === 'POST') {
      // 记录统计
      const { action, brandCount } = req.body;
      
      if (!hasKV) {
        // 如果没有配置 KV，返回模拟数据
        console.log('KV not configured, returning mock data');
        return res.status(200).json({
          success: true,
          message: 'KV not configured',
          stats: { visits: 0, generations: 0, totalBrands: 0 }
        });
      }

      // 使用 KV 存储
      const { kv } = await import('@vercel/kv');
      
      const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
      
      if (action === 'visit') {
        // 记录访问
        await kv.incr('stats:visits:total');
        await kv.incr(`stats:visits:${today}`);
      } else if (action === 'generate') {
        // 记录生成
        await kv.incr('stats:generations:total');
        await kv.incr(`stats:generations:${today}`);
        if (brandCount) {
          await kv.incrby('stats:brands:total', brandCount);
        }
      }

      // 获取总统计
      const visits = await kv.get('stats:visits:total') || 0;
      const generations = await kv.get('stats:generations:total') || 0;
      const totalBrands = await kv.get('stats:brands:total') || 0;

      return res.status(200).json({
        success: true,
        stats: { visits, generations, totalBrands }
      });
    }

    if (req.method === 'GET') {
      // 获取统计数据
      if (!hasKV) {
        return res.status(200).json({
          success: true,
          stats: { visits: 0, generations: 0, totalBrands: 0 }
        });
      }

      const { kv } = await import('@vercel/kv');
      
      const visits = await kv.get('stats:visits:total') || 0;
      const generations = await kv.get('stats:generations:total') || 0;
      const totalBrands = await kv.get('stats:brands:total') || 0;

      return res.status(200).json({
        success: true,
        stats: { visits, generations, totalBrands }
      });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Stats API error:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
}
