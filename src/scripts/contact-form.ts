// PUBLIC_WEB3FORMS_KEY tanımlıysa mesaj e-posta olarak gönderilir;
// tanımlı değilse form içeriği hazır mesaj olarak WhatsApp'ta açılır.
// Form: <form class="cform" data-key data-wa data-subject> + [required] alanlar + .cform-status

export function initContactForms(selector = 'form.cform') {
  document.querySelectorAll<HTMLFormElement>(selector).forEach((form) => {
    const status = form.querySelector<HTMLElement>('.cform-status')!;
    const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
    const baseCls = status.className.replace(/\b(ok|err)\b/g, '').trim();
    const setStatus = (text: string, cls = '') => {
      status.textContent = text;
      status.className = `${baseCls} ${cls}`.trim();
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const missing = [...form.querySelectorAll<HTMLInputElement>('[required]')].find((el) => !el.value.trim());
      if (missing) {
        setStatus('Lütfen ad, telefon ve mesaj alanlarını doldurun.', 'err');
        missing.focus();
        return;
      }

      const data = new FormData(form);
      const key = form.dataset.key;

      if (!key) {
        const lines = [...data.entries()]
          .filter(([k, v]) => k !== 'botcheck' && String(v).trim())
          .map(([k, v]) => `${k}: ${v}`);
        const text = `${form.dataset.subject}\n\n${lines.join('\n')}`;
        window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
        setStatus('Mesajınız WhatsApp’ta hazırlandı, göndermeyi unutmayın.', 'ok');
        return;
      }

      data.append('access_key', key);
      data.append('subject', form.dataset.subject ?? '');
      button.disabled = true;
      setStatus('Gönderiliyor…');
      try {
        const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
        const json = await res.json();
        if (!json.success) throw new Error(json.message);
        form.reset();
        setStatus('Teşekkürler! En kısa sürede dönüş yapacağız.', 'ok');
      } catch {
        setStatus('Gönderilemedi. WhatsApp’tan yazabilir ya da arayabilirsiniz.', 'err');
      } finally {
        button.disabled = false;
      }
    });
  });
}
