/* Appu — a small rule-based portfolio assistant for Vineeth KT.
   Plain HTML/CSS/JS. Answers are written from Vineeth's portfolio;
   Appu is not a large language model and does not invent details. */
(function () {
  'use strict';

  function puppySVG() {
    return '' +
    '<svg class="appu-pup" viewBox="0 0 100 100" role="img" aria-label="Appu the puppy">' +
      '<path class="tail" d="M78 74 Q94 66 92 50 Q84 60 74 64 Z" fill="#0e7c7b"/>' +
      '<g class="head">' +
        '<ellipse class="ear ear-l" cx="24" cy="42" rx="11" ry="20" fill="#12355b" transform="rotate(18 24 42)"/>' +
        '<ellipse class="ear ear-r" cx="76" cy="42" rx="11" ry="20" fill="#12355b" transform="rotate(-18 76 42)"/>' +
        '<circle cx="50" cy="50" r="30" fill="#f3e2c7"/>' +
        '<ellipse cx="50" cy="63" rx="16" ry="12" fill="#fff7ea"/>' +
        '<circle cx="34" cy="38" r="7" fill="#e8c99a" opacity=".7"/>' +
        '<g class="eye"><circle cx="39" cy="48" r="5.2" fill="#fff"/><circle class="pupil" cx="39" cy="48" r="3" fill="#12355b"/></g>' +
        '<g class="eye"><circle cx="61" cy="48" r="5.2" fill="#fff"/><circle class="pupil" cx="61" cy="48" r="3" fill="#12355b"/></g>' +
        '<ellipse cx="50" cy="59" rx="5.5" ry="4" fill="#12355b"/>' +
        '<path d="M50 63 Q50 68 44 68 M50 63 Q50 68 56 68" stroke="#12355b" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<path d="M45 72 Q50 78 55 72 Q54 80 50 80 Q46 80 45 72Z" fill="#e88ca0"/>' +
        '<circle cx="31" cy="58" r="4" fill="#f2b8a0" opacity=".65"/>' +
        '<circle cx="69" cy="58" r="4" fill="#f2b8a0" opacity=".65"/>' +
      '</g>' +
      '<path d="M32 80 Q50 88 68 80 L68 86 Q50 94 32 86Z" fill="#0e7c7b"/>' +
      '<circle cx="50" cy="87" r="3.4" fill="#ffd166" stroke="#12355b" stroke-width="1"/>' +
    '</svg>';
  }

  var ANSWERS = [
    { k: ['skill', 'tool', 'power bi', 'sql', 'python', 'excel', 'looker', 'domo'],
      a: "Vineeth works with Power BI, Looker and DOMO for dashboards, SQL and Python (Pandas) for analysis, and advanced Excel for reporting. He also uses ETL, AWS, Azure, MySQL, MongoDB, SharePoint, Power Apps and Power Automate." },
    { k: ['retail', 'dashboard', 'project', 'portfolio', 'sales'],
      a: "His featured project is a Retail Sales & Operations KPI Dashboard built from 5,000 orders: $875,906 in sales, 32.0% margin and a 6.1% return rate. One finding: online returns (7.7%) ran well above in-store returns (4.3%). Code and data are on GitHub: https://github.com/Vineethkt20/retail-sales-kpi-dashboard" },
    { k: ['experience', 'invisor', 'worked', 'job history', 'background'],
      a: "Vineeth worked as a Data Analyst at Invisor Global in Kochi, India, from March to September 2021 — analysing and cleaning business data, preparing reports and supporting day-to-day data requests." },
    { k: ['education', 'study', 'college', 'degree', 'conestoga', 'npower', 'btech', 'university'],
      a: "He has a Graduate Certificate in Cloud Data Management from Conestoga College in Milton, Ontario (2024–2025) and a BTech in Computer Science from PRIST University in India (2019–2023). He's currently in NPower Canada's AI and Data Analytics program, expected to finish in January 2027." },
    { k: ['certif', 'aws', 'ibm', 'google', 'azure'],
      a: "Completed: AWS Certified Cloud Practitioner, IBM Data Analyst Professional Certificate, IBM Business Intelligence and Google AI Essentials. In progress: Google Business Intelligence and Microsoft Azure Data Engineer Associate." },
    { k: ['where', 'location', 'based', 'relocat', 'mississauga', 'remote', 'hybrid', 'canada'],
      a: "Vineeth is based in Mississauga, Ontario. He's open to remote, hybrid or on-site work and can relocate anywhere in Canada." },
    { k: ['contact', 'email', 'reach', 'message', 'hire'],
      a: "You can email Vineeth at vineethviviz@gmail.com, use the contact form at the bottom of this page, or connect on LinkedIn: https://www.linkedin.com/in/vineeth-kt" },
    { k: ['resume', 'cv'],
      a: "There's a Resume button at the top of this page. If it doesn't open yet, email vineethviviz@gmail.com and he'll send it over." },
    { k: ['github', 'code', 'linkedin'],
      a: "GitHub: https://github.com/Vineethkt20 — the retail dashboard project is pinned there. LinkedIn: https://www.linkedin.com/in/vineeth-kt" },
    { k: ['available', 'availability', 'start', 'looking', 'role', 'open to'],
      a: "Vineeth is actively looking for a junior data analyst, business analyst or BI/reporting role in Canada. The fastest way to reach him is vineethviviz@gmail.com or the contact form below." },
    { k: ['who', 'vineeth', 'about', 'appu', 'you'],
      a: "I'm Appu, Vineeth's little portfolio assistant. Vineeth KT is a junior data analyst in Mississauga who builds clear dashboards and KPI reports with Power BI, SQL, Python and Excel. Ask me about his skills, projects or experience!" },
    { k: ['hello', 'hi', 'hey'],
      a: "Hello! I'm Appu. Ask me about Vineeth's skills, his retail dashboard project, experience, or how to contact him." },
    { k: ['thank'],
      a: "You're welcome! If you'd like to talk to Vineeth directly, email vineethviviz@gmail.com or use the contact form at the bottom of the page." }
  ];

  function answerFor(text) {
    var q = ' ' + text.toLowerCase() + ' ';
    for (var i = 0; i < ANSWERS.length; i++) {
      for (var j = 0; j < ANSWERS[i].k.length; j++) {
        if (q.indexOf(ANSWERS[i].k[j]) !== -1) return ANSWERS[i].a;
      }
    }
    return "I can help with Vineeth's skills, projects, experience, education, certifications and contact details. Try one of the suggested questions, or email him at vineethviviz@gmail.com for anything else.";
  }

  function linkify(el, text) {
    var parts = text.split(/(https?:\/\/[^\s]+|[\w.+-]+@[\w-]+\.[\w.]+)/g);
    parts.forEach(function (part) {
      if (/^https?:\/\//.test(part)) {
        var a = document.createElement('a');
        a.href = part; a.textContent = part.replace('https://', '');
        a.target = '_blank'; a.rel = 'noopener';
        el.appendChild(a);
      } else if (/@/.test(part) && part.indexOf(' ') === -1) {
        var m = document.createElement('a');
        m.href = 'mailto:' + part; m.textContent = part;
        el.appendChild(m);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function build() {
    if (document.getElementById('appu-btn')) return;

    var btn = document.createElement('button');
    btn.id = 'appu-btn'; btn.className = 'appu-btn';
    btn.setAttribute('aria-label', 'Chat with Appu, Vineeth\'s assistant');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span class="appu-btn-label">Ask Appu</span>' + puppySVG();

    var panel = document.createElement('div');
    panel.id = 'appu-panel'; panel.className = 'appu-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Chat with Appu');
    panel.innerHTML =
      '<div class="appu-head">' +
        '<div class="appu-avatar">' + puppySVG() + '</div>' +
        '<div><h3>Appu</h3><p>Vineeth\'s portfolio assistant</p>' +
        '<div class="appu-status" id="appu-status">Watching and ready to help</div></div>' +
        '<button class="appu-close" id="appu-close" aria-label="Close chat">✕</button>' +
      '</div>' +
      '<div class="appu-msgs" id="appu-msgs" aria-live="polite"></div>' +
      '<div class="appu-chips" id="appu-chips"></div>' +
      '<form class="appu-form" id="appu-form">' +
        '<input class="appu-input" id="appu-input" type="text" placeholder="Ask about Vineeth\'s work..." aria-label="Ask Appu a question" autocomplete="off">' +
        '<button class="appu-send" type="submit" aria-label="Send">➤</button>' +
      '</form>' +
      '<div class="appu-note">Appu answers from Vineeth\'s portfolio. For anything else, email vineethviviz@gmail.com.</div>';

    document.body.appendChild(btn);
    document.body.appendChild(panel);

    var msgs = panel.querySelector('#appu-msgs');
    var input = panel.querySelector('#appu-input');
    var status = panel.querySelector('#appu-status');
    var pupils = panel.querySelectorAll('.pupil');
    var greeted = false;

    function setStatus(text) { status.textContent = text; }
    function moveEyes(x, y) {
      pupils.forEach(function (p) { p.style.transform = 'translate(' + x + 'px,' + y + 'px)'; });
    }
    function addMsg(text, who) {
      var d = document.createElement('div');
      d.className = 'appu-msg ' + who;
      if (who === 'bot') linkify(d, text); else d.textContent = text;
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
      return d;
    }
    function ask(text) {
      if (!text.trim()) return;
      addMsg(text, 'user');
      input.value = '';
      panel.classList.remove('reading');
      panel.classList.add('thinking');
      setStatus('Appu is thinking...');
      moveEyes(0, -1.5);
      var dots = document.createElement('div');
      dots.className = 'appu-msg bot appu-dots';
      dots.innerHTML = '<span></span><span></span><span></span>';
      msgs.appendChild(dots);
      msgs.scrollTop = msgs.scrollHeight;
      setTimeout(function () {
        dots.remove();
        panel.classList.remove('thinking');
        setStatus('Watching and ready to help');
        moveEyes(0, 0);
        addMsg(answerFor(text), 'bot');
      }, 850);
    }

    var chips = ['What are his skills?', 'Tell me about the retail dashboard', 'His experience?', 'How do I contact him?'];
    var chipBox = panel.querySelector('#appu-chips');
    chips.forEach(function (label) {
      var c = document.createElement('button');
      c.type = 'button'; c.className = 'appu-chip'; c.textContent = label;
      c.addEventListener('click', function () { ask(label); });
      chipBox.appendChild(c);
    });

    function openPanel() {
      panel.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      if (!greeted) {
        greeted = true;
        addMsg("Hi, I'm Appu — Vineeth's little assistant. Ask me about his skills, projects, experience, or how to reach him.", 'bot');
      }
      setTimeout(function () { input.focus(); }, 60);
    }
    function closePanel() {
      panel.classList.remove('open', 'reading', 'thinking');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }

    btn.addEventListener('click', function () {
      if (panel.classList.contains('open')) closePanel(); else openPanel();
    });
    panel.querySelector('#appu-close').addEventListener('click', closePanel);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) closePanel();
    });
    panel.querySelector('#appu-form').addEventListener('submit', function (e) {
      e.preventDefault();
      ask(input.value);
    });

    /* Watching / reading states: eyes follow typing, head tilts. */
    input.addEventListener('focus', function () { setStatus('Appu is watching...'); moveEyes(0, 1.2); });
    input.addEventListener('blur', function () {
      panel.classList.remove('reading');
      if (!panel.classList.contains('thinking')) setStatus('Watching and ready to help');
      moveEyes(0, 0);
    });
    input.addEventListener('input', function () {
      var len = input.value.length;
      panel.classList.toggle('reading', len > 0);
      setStatus(len > 0 ? 'Appu is reading...' : 'Appu is watching...');
      moveEyes(Math.min(2, -2 + (len % 12) / 3), 1.4);
    });
    panel.addEventListener('mousemove', function (e) {
      if (panel.classList.contains('thinking') || document.activeElement === input) return;
      var r = panel.getBoundingClientRect();
      moveEyes(((e.clientX - r.left) / r.width - .5) * 3.4, ((e.clientY - r.top) / r.height - .5) * 2.6);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
