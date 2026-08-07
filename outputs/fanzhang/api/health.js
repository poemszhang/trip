/** Legacy health check — delegates to config shape. */
module.exports = function handler(_req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const cutout = process.env.CUTOUT_API === '1';
  res.status(200).json({ ok: true, cutout });
};
