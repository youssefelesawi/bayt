// بيت — أرشيف الملفات
(() => {
  const $ = (s) => document.querySelector(s);

  const ITEMS = [
    {
      section: 'شبكة البنك',
      items: [
        {
          slug: 'bank-simulator.pkt',
          name: 'ملف محاكي الشبكة — Packet Tracer',
          file: 'MNU-Bank-Simulator-4K-2Floors.pkt',
          note: 'الملف النهائي: راوترين، سويتشات، VLANs، والسيرفر.',
          size: '3.3 ميجا',
          kind: 'pkt',
        },
        {
          slug: 'network-ar.pdf',
          name: 'ملف الشبكة بالفصحى',
          file: 'MNU-Bank-Branch-Network-AR.pdf',
          note: 'PDF كامل عن تصميم الشبكة وطبقاتها.',
          size: '2.3 ميجا',
          kind: 'pdf',
        },
      ],
    },
    {
      section: 'العرض والشرح',
      items: [
        {
          slug: 'deck-en.pptx',
          name: 'البريزنتيشن الإنجليزي',
          file: 'MNU-Bank-Branch-Network-Course-English.pptx',
          note: '٧ سلايدات للعرض.',
          size: '4.3 ميجا',
          kind: 'pptx',
        },
        {
          slug: 'deck-explanation-ar.pdf',
          name: 'شرح السلايدات بالعربي',
          file: 'MNU-Bank-Deck-Explanation-AR.pdf',
          note: 'كل سلايد وشرحها بالعربي.',
          size: '205 كيلو',
          kind: 'pdf',
        },
        {
          slug: 'voice-note.m4a',
          name: 'الشرح الصوتي',
          file: 'شرح-الباور-بوينت.m4a',
          note: 'تسجيل صوتي لشرح العرض.',
          size: '1.9 ميجا',
          kind: 'audio',
        },
      ],
    },
    {
      section: 'صور الاختبارات',
      items: [
        { slug: 'proof-1.png', name: 'لقطة اختبار', file: 'd7c-72b7b62f.png', note: '', size: '69 كيلو', kind: 'img' },
        { slug: 'proof-2.png', name: 'لقطة اختبار', file: 'e5c-85a7b30a.png', note: '', size: '27 كيلو', kind: 'img' },
        { slug: 'proof-3.png', name: 'لقطة اختبار', file: 'proof3c-53255e6f.png', note: '', size: '367 كيلو', kind: 'img' },
        { slug: 'proof-4.png', name: 'لقطة اختبار', file: 'proof4c-0975405b.png', note: '', size: '242 كيلو', kind: 'img' },
      ],
    },
  ];

  const ICONS = {
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/></svg>',
    pptx: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h4M10 16h4"/></svg>',
    pkt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 12v1M11 12v1M15 12v1M18 12v1"/></svg>',
    audio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 10v4M9 7v10M13 9v6M17 6v12M21 10v4"/></svg>',
    img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4 4 3 3-2 4 3"/></svg>',
  };

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const chips = $('#chips');
  const sectionsEl = $('#sections');

  chips.innerHTML =
    '<button class="chip active" data-jump="all">الكل</button>' +
    ITEMS.map((s) => `<button class="chip" data-jump="${esc(s.section)}">${esc(s.section)}</button>`).join('');

  chips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    chips.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === btn));
    const target = btn.dataset.jump;
    if (target === 'all') window.scrollTo({ top: 0, behavior: 'smooth' });
    else {
      const el = document.getElementById('sec-' + encodeURIComponent(target));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  sectionsEl.innerHTML = ITEMS.map((group, gi) => {
    const cards = group.items
      .map((it, i) => {
        const thumb =
          it.kind === 'img'
            ? `<img class="thumb" src="${esc(it.slug)}" alt="" loading="lazy">`
            : `<div class="card-ico">${ICONS[it.kind] || ICONS.pdf}</div>`;
        return `<article class="card">
          ${thumb}
          <div class="card-body">
            <div class="card-title">${esc(it.name)}</div>
            ${it.note ? `<div class="card-note">${esc(it.note)}</div>` : ''}
            <div class="card-meta"><span>${esc(it.size)}</span><span dir="ltr">${esc(it.file)}</span></div>
            <div class="card-actions">
              <a href="${esc(it.slug)}" download>تنزيل</a>
              <a class="open" href="${esc(it.slug)}" target="_blank" rel="noopener">فتح</a>
            </div>
          </div>
        </article>`;
      })
      .join('');
    return `<section class="group" id="sec-${encodeURIComponent(group.section)}">
      <div class="row-head"><h2>${esc(group.section)}</h2><span class="hint">${group.items.length} ملف</span></div>
      <div class="grid">${cards}</div>
    </section>`;
  }).join('');

  // share / QR
  const qrLib = () => window.qrcode;
  $('#share-btn').addEventListener('click', () => {
    const url = location.href.split('#')[0];
    const box = $('#qr-box');
    box.innerHTML = '';
    if (typeof qrLib() === 'function') {
      try {
        const qr = qrLib()(0, 'M');
        qr.addData(url);
        qr.make();
        box.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 0 });
      } catch (err) {
        box.innerHTML = '';
      }
    }
    $('#qr-url').textContent = url;
    $('#share-modal').hidden = false;
  });
  $('#share-close').addEventListener('click', () => ($('#share-modal').hidden = true));
  $('#share-modal').addEventListener('click', (e) => {
    if (e.target.id === 'share-modal') $('#share-modal').hidden = true;
  });
  $('#copy-btn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.href.split('#')[0]);
      $('#copy-btn').textContent = 'اتنسخ';
      setTimeout(() => ($('#copy-btn').textContent = 'انسخ الرابط'), 1600);
    } catch (err) {
      $('#copy-btn').textContent = 'انسخه من تحت';
    }
  });
})();
