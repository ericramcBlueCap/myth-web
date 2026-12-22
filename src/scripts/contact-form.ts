const form = document.querySelector<HTMLFormElement>('#contact');

if (form) {
  const status = form.querySelector<HTMLElement>('.status')!;
  const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const fields = [...form.querySelectorAll<HTMLInputElement>('[required]')];
  const { endpoint = '', email = '' } = form.dataset;
  let sending = false;
  form.noValidate = true; // Inline messages below replace the browser bubbles.

  const message = (f: HTMLInputElement) => {
    if (!f.value.trim()) return f.type === 'select-one' ? 'Select one.' : 'Fill in this field.';
    if (f.validity.typeMismatch) return 'Enter a valid email address.';
    return '';
  };
  const check = (f: HTMLInputElement) => {
    const text = message(f);
    document.getElementById(f.getAttribute('aria-describedby')!)!.textContent = text;
    if (text) f.setAttribute('aria-invalid', 'true');
    else f.removeAttribute('aria-invalid');
    return !text;
  };
  const say = (text: string, failed = false) => {
    status.classList.toggle('failed', failed);
    status.textContent = text;
  };

  // `input`, not `change`: clearing a message on blur would move the submit button under the
  // pointer between mousedown and mouseup, and the click would be lost.
  for (const f of fields) f.addEventListener('input', () => f.hasAttribute('aria-invalid') && check(f));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    say('');
    const invalid = fields.filter((f) => !check(f));
    if (invalid.length) return invalid[0].focus();

    const data = new FormData(form);
    if (data.get('website')) return; // Honeypot.

    if (!endpoint) {
      const body = ['name', 'company', 'company_type', 'email', 'myth'].map((k) => `${k.replace('_', ' ')}: ${data.get(k)}`).join('\n\n');
      location.href = `mailto:${email}?subject=${encodeURIComponent('Tell us your myth')}&body=${encodeURIComponent(body)}`;
      say(`Nothing has been sent yet. Send the draft that opened in your email app, or write to ${email}.`);
      return;
    }

    sending = true;
    button.setAttribute('aria-disabled', 'true');
    try {
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      say('Received. Next, we review your challenge.');
    } catch {
      say(`Your message was not sent. Try again, or write to ${email}.`, true);
    } finally {
      sending = false;
      button.removeAttribute('aria-disabled');
    }
  });
}
