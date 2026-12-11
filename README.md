# Heliantus Terapias — Site Institucional

Site institucional da **Dra. Lucylene Vidal**, terapeuta de Psicanálise e Medicina Integrativa (Homeopatia, Florais, Fitoterapia e Ortomolecular), com atendimento com hora marcada — presencial em Juiz de Fora/MG e online para todo o Brasil.

🌐 **Site publicado:** https://heliantushomeopatia.vercel.app/

---

## Sobre o projeto

Página única (single-page), responsiva e sem dependências de build — um único `index.html` com CSS e JavaScript embutidos, mais a pasta `assets/` com as imagens. O layout foi construído a partir da identidade visual do cartão da clínica: fundo creme quente, verde profundo, dourado, girassóis fotográficos, tipografia serifada clássica e a frase-assinatura *"Cuidar da mente, do corpo e do espírito é o caminho para uma vida plena."*

### Seções

- **Herói** — nome da terapeuta, áreas de atuação, botões de ação e foto principal, com banner de girassóis fosco ao fundo
- **Áreas de atuação** — faixa com as 6 terapias e ícones desenhados à semelhança do cartão
- **A terapeuta** — apresentação, formação (Doutoranda em Psicanálise · Fitoterapeuta pela Fiocruz · Homeopata pela UFV · Terapeuta Ortomolecular) e foto
- **Terapias** — cards com foto para Psicanálise, Fitoterapia, Florais, Homeopatia, Ortomolecular e Medicina Integrativa
- **Como funciona** — atendimento em 3 passos: primeira conversa, plano terapêutico sob medida e acompanhamento contínuo
- **Frase-assinatura** — imagem de girassóis com a frase do cartão
- **Dúvidas frequentes (FAQ)** — perguntas em formato acordeão
- **Agendamento** — formulário de solicitação (nome, WhatsApp com máscara brasileira, modalidade presencial/online, data preferida, terapia de interesse e mensagem) com validação e tela de resumo. Após montar a solicitação, o visitante envia pelo **WhatsApp** (mensagem já preenchida, com um toque de confirmação) e/ou por **e-mail** (botão opcional que envia uma cópia para `lufejuvi@yahoo.com.br` pela função `api/agendar.js`). *Nenhuma reserva é automática: a confirmação do horário é combinada no WhatsApp.*
- **Rodapé** — navegação, contato e Instagram ([@lucylenevidal8](https://www.instagram.com/lucylenevidal8/))

### Decisões de conteúdo

- **Atendimento particular** (sem convênios), **sem agenda fixa** — horários combinados na confirmação de cada agendamento
- **Sem endereço completo** publicado — apenas cidade e modalidade online
- **Sem valores** — repassados no contato direto

---

## Tecnologias

- HTML5 semântico, CSS moderno (grid, flexbox, variáveis, `clamp()`, `env(safe-area-inset-*)`) e JavaScript puro
- Fontes: **Playfair Display** (títulos) e **Source Sans 3** (texto), via Google Fonts
- Ícones das terapias em SVG inline (símbolos reutilizáveis)
- Acessibilidade: foco visível, navegação por teclado, `prefers-reduced-motion`, atributos ARIA e textos alternativos
- Responsivo do desktop ao celular (testado em iPhone 14)
- Envio por e-mail via função serverless da Vercel (`api/agendar.js`, runtime Edge) chamando a API do **Resend** — a chave fica apenas como variável de ambiente `RESEND_API_KEY` no painel da Vercel (nunca no código)

---

## Estrutura do repositório

```
heliantushomeopatia/
├── index.html          # página completa (CSS + JS embutidos)
├── api/
│   └── agendar.js      # função Vercel: envia a solicitação por e-mail (Resend)
├── assets/             # imagens usadas pelo site
│   ├── banner.jpg                  # fundo do herói e da frase-assinatura
│   ├── fotobanner.jpg              # foto principal do herói
│   ├── dra-recorte.jpg             # foto da seção "A terapeuta"
│   ├── meditacao.jpg               # card Psicanálise
│   ├── cha-erwas.jpg               # card Fitoterapia
│   ├── flores-rosas.jpg            # card Florais
│   ├── girassol-close.jpg          # card Homeopatia
│   ├── ortomolecular.jpg           # card Ortomolecular
│   ├── cartao-flor-topo.jpg        # logo / rodapé / Medicina Integrativa
│   └── cartao-girassol-baixo.jpg   # foto circular do agendamento
├── README.md
└── .gitignore
```

> Mantenha esta relação sincronizada: toda imagem em `assets/` deve ser usada pelo site, e toda imagem referenciada deve existir na pasta.

---

## Como rodar localmente

Não há build nem dependências. Basta servir a pasta com qualquer servidor estático:

```bash
# Python (na raiz do repositório)
python -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador.

**No celular (mesma rede Wi-Fi):** com o servidor rodando, descubra o IP local do PC (ex.: `ipconfig` no Windows) e acesse `http://<IP-DO-PC>:8000` no navegador do celular. Se o Windows perguntar sobre firewall, permita o acesso.

Também é possível abrir o `index.html` direto pelo navegador (`file://`), mantendo a pasta `assets/` ao lado.

---

## Publicação (Vercel)

O site é publicado na **Vercel** (produção):

- **URL pública:** https://heliantushomeopatia.vercel.app/
- Deploy de produção a partir desta pasta:

```powershell
cd C:\omnirote-claude\heliantushomeopatia-public
vercel deploy --prod --yes
```

> O projeto ainda não está conectado ao GitHub na Vercel — por isso cada nova versão é publicada com o comando acima (leva menos de 1 minuto). Para automatizar, conecte o repositório em Vercel → Settings → Git.

Para versionar junto:

```bash
git add -A
git commit -m "sua mensagem"
git push origin main
```

---

## Contato

- **Terapeuta:** Dra. Lucylene Vidal — Psicanálise e Medicina Integrativa
- **WhatsApp:** (32) 99177-8883
- **Instagram:** [@lucylenevidal8](https://www.instagram.com/lucylenevidal8/)
- **Atendimento:** Juiz de Fora/MG e online, com hora marcada, regime particular

---

*As terapias integrativas complementam o cuidado em saúde e não substituem o acompanhamento médico em situações de urgência ou emergência.*
