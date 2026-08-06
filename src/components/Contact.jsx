import { useState } from 'react';
import { profile } from '../content.js';
import Reveal from './Reveal.jsx';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Opens the visitor's email client with a pre-filled message addressed to you.
  // No backend or server required — works the moment this site is hosted anywhere.
  function handleSubmit(e) {
    e.preventDefault();

    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );

    setStatus('sending');
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    // Some mail clients fail silently; give the visitor a way to retry.
    setTimeout(() => setStatus('sent'), 1500);
  }

  return (
    <Reveal as="section" id="contact">
      <div className="section-head">
        <h2>Contact</h2>
      </div>
      <div className="contact-block">
        <div className="contact-lead">
          Have a project in mind, or just want to talk shop? I'd like to hear from you.
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              required
              maxLength={100}
            />
          </div>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              maxLength={150}
            />
          </div>
          <div className="form-row">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              required
              maxLength={2000}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Opening email app…' : 'Send Message →'}
          </button>
          <p className="form-status" aria-live="polite">
            {status === 'sent'
              ? 'Your email app should open with the message pre-filled. If it did not, check your default email client and try again.'
              : `This opens your email app with the message pre-filled, addressed to ${profile.email}.`}
          </p>
        </form>

        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            github
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            linkedin
          </a>
        </div>
      </div>
    </Reveal>
  );
}
