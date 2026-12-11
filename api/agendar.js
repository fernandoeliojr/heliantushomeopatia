export const config = { runtime: 'edge' };

const TO = 'lufejuvi@yahoo.com.br';
const SUBMIT_URL = 'https://formsubmit.co/ajax/lufejuvi@yahoo.com.br';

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
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        nome, telefone, tipo, data: dataPref, terapia, mensagem: mensagem || '(sem observações)',
        _subject: subject, _template: 'table',
      }),
    });
    const detail = await r.text().catch(() => '');
    let payload = {};
    try { payload = JSON.parse(detail); } catch {}
    const succeeded = payload.success === true || payload.success === 'true';
    if (!r.ok || !succeeded) {
      const msg = String(payload.message || detail || '');
      const pending = /confirm|activat|verify/i.test(msg);
      return json({ ok: false, error: pending ? 'activation_pending' : 'email_failed', detail: msg.slice(0, 300) }, 502);
    }
    return json({ ok: true });
  } catch (e) {
    return json({ ok: false, error: 'network' }, 502);
  }
}
