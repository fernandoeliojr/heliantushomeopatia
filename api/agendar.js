export const config = { runtime: 'edge' };

const TO = 'lufejuvi@yahoo.com.br';
const FROM = 'Heliantus Terapias <onboarding@resend.dev>';

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}

export default async function handler(req) {
  if (req.method !== 'POST') return json({ ok: false, error: 'method' }, 405);

  const apiKey = process.env.RESEND_API_KEY || '';
  if (!apiKey) return json({ ok: false, error: 'email_not_configured' }, 503);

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

  const html = `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;padding:24px;color:#2E1F0E">
  <h2 style="color:#1F3D2B">Novo agendamento pelo site</h2>
  <p><strong>Nome:</strong> ${esc(nome)}<br>
  <strong>WhatsApp:</strong> ${esc(telefone)}<br>
  <strong>Modalidade:</strong> ${esc(tipo)}<br>
  <strong>Data preferida:</strong> ${esc(dataPref)}<br>
  <strong>Terapia:</strong> ${esc(terapia)}</p>
  ${mensagem ? `<p><strong>Mensagem:</strong> ${esc(mensagem)}</p>` : ''}
  <p style="color:#7A6A56">Responda pelo WhatsApp do paciente para confirmar o horário.</p>
</div>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [TO], reply_to: telefone, subject, text, html }),
    });
    if (!r.ok) {
      const detail = await r.text().catch(() => '');
      return json({ ok: false, error: 'resend_failed', detail: detail.slice(0, 300) }, 502);
    }
    return json({ ok: true });
  } catch (e) {
    return json({ ok: false, error: 'network' }, 502);
  }
}
