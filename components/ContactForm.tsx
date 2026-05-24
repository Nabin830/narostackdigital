'use client';

import { useState } from 'react';

type ContactFormProps = {
  support?: boolean;
};

export default function ContactForm({ support = false }: ContactFormProps) {
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border bg-white p-6 shadow-sm"
    >
      {done && (
        <p className="rounded-xl bg-green-50 p-3 font-medium text-green-700">
          {support
            ? 'Your support ticket has been submitted. Our team will contact you soon.'
            : 'Thank you for contacting NarostackDigital. Our team will reply soon.'}
        </p>
      )}

      <input className="input" required placeholder="Full name" />

      <input
        className="input"
        type="email"
        required
        placeholder="Email address"
      />

      <input className="input" placeholder="Phone number" />

      <input
        className="input"
        placeholder={support ? 'Order number' : 'Company name'}
      />

      {support ? (
        <>
          <select className="input" defaultValue="">
            <option value="" disabled>
              Issue type
            </option>
            <option value="payment">Payment</option>
            <option value="technical-support">Technical support</option>
            <option value="delivery">Delivery</option>
          </select>

          <select className="input" defaultValue="">
            <option value="" disabled>
              Priority
            </option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </>
      ) : (
        <select className="input" defaultValue="">
          <option value="" disabled>
            Service interested in
          </option>
          <option value="cybersecurity">Cybersecurity</option>
          <option value="cloud-solutions">Cloud Solutions</option>
          <option value="software-development">Software Development</option>
          <option value="it-consulting">IT Consulting</option>
        </select>
      )}

      <textarea className="input min-h-32" required placeholder="Message" />

      <button
        type="submit"
        className="rounded-xl bg-gradient-to-r from-blue-700 to-emerald-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:opacity-90"
      >
        Submit
      </button>
    </form>
  );
}