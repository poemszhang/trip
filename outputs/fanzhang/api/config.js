/** Runtime config: Supabase keys (public anon) + feature flags. */
module.exports = function handler(_req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const supabaseUrl = process.env.SUPABASE_URL || '';
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || '';
  const cutout = process.env.CUTOUT_API === '1';

  res.status(200).json({
    ok: true,
    cutout,
    cutoutClient: true,
    supabase: supabaseUrl && supabaseAnonKey
      ? { url: supabaseUrl, anonKey: supabaseAnonKey }
      : null,
  });
};
