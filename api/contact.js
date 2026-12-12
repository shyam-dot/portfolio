// The browser calls this same-origin route; Resend credentials stay server-side.
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).send('Method not allowed');
  }

  const host = String(req.headers?.['x-forwarded-host'] || req.headers?.host || '').split(',')[0].trim();
  try {
    if (!host || !req.headers?.origin || new URL(req.headers.origin).host !== host) return res.status(403).send('Invalid origin');
  } catch {
    return res.status(403).send('Invalid origin');
  }
  if (!String(req.headers?.['content-type'] || '').toLowerCase().includes('application/json')) return res.status(415).send('JSON required');

  let b;
  try {
    const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
    if (Buffer.byteLength(raw) > 12000) return res.status(413).send('Request too large');
    b = typeof req.body === 'string' ? JSON.parse(raw || '{}') : req.body;
  } catch {
    return res.status(400).send('Invalid request');
  }
  if (!b || typeof b !== 'object' || Array.isArray(b)) return res.status(400).send('Invalid request');
  if (typeof b.company === 'string' && b.company.trim()) return res.status(200).send('sent');

  const name = typeof b.name === 'string' ? b.name.replace(/[\r\n]/g, ' ').trim() : '';
  const email = typeof b.email === 'string' ? b.email.trim() : '';
  const message = typeof b.message === 'string' ? b.message.trim() : '';
  if (!name || name.length > 100 || email.length > 254 || !/^\S+@\S+\.\S+$/.test(email) || !message || message.length > 5000) {
    return res.status(400).send('Missing or invalid fields');
  }
  if (!process.env.RESEND_API_KEY) return res.status(500).send('Mail is not configured');

  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || 'Portfolio <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO || 'shyamshyamshyam13@gmail.com'],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        html: `<p><b>${esc(name)}</b> (${esc(email)})</p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
      }),
    });
    return res.status(sent.ok ? 200 : 502).send(sent.ok ? 'sent' : 'Mail service error');
  } catch {
    return res.status(502).send('Mail service unavailable');
  }
};
