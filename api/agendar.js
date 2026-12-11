export const config = { runtime: 'edge' };

const TO = 'lufejuvi@yahoo.com.br';
const SUBMIT_URL = 'https://api.web3forms.com/submit';

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}

export default async function handler(req) {
  if (req.method !== 'POST') return json({ ok: false, error: 'method' }, 405);

  let data;
  try { data = await req.json(); } catch { return json({ ok: false, error: 'invalid_json' }, 400); }

  const nome = String(data.nome || '').trim().slice(0, 120);
  const telefone = String(data.telefone || '').trim().slice(0, 40);
  const tipo = String(data.tipo || '').trim().slice(0, 40);
  const dataPref = String(data.data || '').trim().slice(0, 60);
  const terapia = String(data.terapia || '').trim().slice(0, 80);
  const mensagem = String(data.mensagem || '').trim().slice(0, 2000);

  if (nome.length < 3 || telefone.replace(/\D/g, '').length < 10 || !dataPref || !terapia) {
    return json({ ok: false, error: 'validation' }, 400);
  }

  const subject = `Novo agendamento pelo site — ${nome}`;
  const text = [
    'Novo agendamento recebido pelo site Heliantus Terapias.',
    '',
    `Nome: ${nome}`,
    `WhatsApp: ${telefone}`,
    `Modalidade: ${tipo}`,
    `Data preferida: ${dataPref}`,
    `Terapia de interesse: ${terapia}`,
    mensagem ? `Mensagem: ${mensagem}` : 'Mensagem: (sem observações)',
    '',
    'Responda pelo WhatsApp do paciente para confirmar o horário.',
  ].join('\n');

  try {
    const r = await fetch(SUBMIT_URL, {
      method: 'POST',
      signal: AbortSignal.timeout(20000),
      headers: {
        'content-type': 'application/json', accept: 'application/json',
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
        origin: 'https://heliantushomeopatia.vercel.app',
        referer: 'https://heliantushomeopatia.vercel.app/',
      },
      body: JSON.stringify({
        access_key: String(process.env.WEB3FORMS_KEY || '').replace(/\s+/g, ''),
        subject, from_name: 'Heliantus Terapias — Site',
        nome, telefone, tipo, data: dataPref, terapia, mensagem: mensagem || '(sem observações)',
      }),
    });
    const detail = await r.text().catch(() => '');
    let payload = {};
    try { payload = JSON.parse(detail); } catch {}
    const succeeded = payload.success === true || payload.success === 'true';
    if (!r.ok || !succeeded) {
      const msg = String(payload.message || detail || '');
      return json({ ok: false, error: 'email_failed', detail: (msg || text).slice(0, 300) }, 502);
    }
    return json({ ok: true });
  } catch (e) {
    return json({ ok: false, error: 'network' }, 502);
  }
}
