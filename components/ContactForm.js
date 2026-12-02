'use client';

import { useEffect, useState } from 'react';

function Arrow() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg>;
}

export default function ContactForm() {
  const [prepared, setPrepared] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    const warn = (event) => {
      if (!dirty) return;
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Enquiry: ${data.get('interest')} — ${data.get('name')}`;
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nInterested in: ${data.get('interest')}\n\n${data.get('message')}`;
    setPrepared(true);
    setDirty(false);
    window.location.href = `mailto:hello@thespacebali.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form
      className="enquiry-form"
      action="mailto:hello@thespacebali.org"
      method="post"
      encType="text/plain"
      onSubmit={handleSubmit}
      onChange={() => setDirty(true)}
      aria-describedby="form-note"
    >
      <h3>What would you like to join?</h3>
      <div className="form-row">
        <label>Name<input name="name" type="text" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" spellCheck={false} required /></label>
      </div>
      <label>I’m interested in
        <select name="interest" defaultValue="200-hour Yoga Teacher Training">
          <option>200-hour Yoga Teacher Training</option><option>Daily yoga & workshops</option><option>Coworking</option><option>Venue rental & events</option><option>Cafe & community</option>
        </select>
      </label>
      <label className="message-field">Message<textarea name="message" rows="3" required placeholder="Tell us which date or option you are considering…" /></label>
      <div className="form-submit">
        <button type="submit" className="button button-dark">Prepare enquiry <Arrow /></button>
        <p id="form-note" role="status" aria-live="polite">{prepared ? 'Your email app has been asked to open. Send the prepared message there to complete your enquiry.' : 'This opens your email app; nothing is sent or stored here. You can also email us directly.'}</p>
      </div>
      <noscript><p>Email hello@thespacebali.org directly if your mail app does not open.</p></noscript>
    </form>
  );
}
