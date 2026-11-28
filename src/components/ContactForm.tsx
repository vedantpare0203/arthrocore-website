'use client';

import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { COMPANY } from '@/lib/company';

export function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Booking enquiry');
  const [message, setMessage] = useState('');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`[${COMPANY.brand} Website] ${topic} - ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone || 'Not provided'}\nTopic: ${topic}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
          Your name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          className="mt-1.5 w-full rounded-xl border border-primarySoft bg-background px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-primary focus:bg-white focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-phone" className="block text-sm font-medium text-ink">
          Mobile number
        </label>
        <input
          id="contact-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. +91 98XXXXXXXX"
          className="mt-1.5 w-full rounded-xl border border-primarySoft bg-background px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-primary focus:bg-white focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-topic" className="block text-sm font-medium text-ink">
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-primarySoft bg-background px-4 py-3 text-sm text-ink focus:border-primary focus:bg-white focus:outline-none"
        >
          <option value="Booking enquiry">Booking enquiry</option>
          <option value="Doctor or physiotherapist onboarding">
            Doctor or physiotherapist onboarding
          </option>
          <option value="Payment or refund support">Payment or refund support</option>
          <option value="Grievance or privacy request">Grievance or privacy request</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help you?"
          className="mt-1.5 w-full rounded-xl border border-primarySoft bg-background px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-primary focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primaryLight"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Open email client to send
      </button>
      <p className="text-center text-xs text-muted">
        Submitting opens your default email app addressed to {COMPANY.email}.
      </p>
    </form>
  );
}
