'use server';

import { Resend } from 'resend';
import { profile } from '@/content/profile';

export type ContactState =
  | { status: 'idle' }
  | { status: 'sent'; id: string }
  | { status: 'fallback'; mailto: string }
  | {
      status: 'error';
      message: string;
      fields?: Partial<Record<'name' | 'email' | 'message', string>>;
      values?: { name: string; email: string; message: string };
    };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function mailtoFor(name: string, email: string, message: string) {
  const subject = `Portfolio: hello from ${name || 'a visitor'}`;
  const body = `${message}\n\n— ${name}${email ? ` <${email}>` : ''}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Sends via Resend when configured; otherwise hands the client a pre-filled mailto: link. */
export async function sendMessage(_prev: ContactState, form: FormData): Promise<ContactState> {
  const name = String(form.get('name') ?? '')
    .trim()
    .slice(0, 120);
  const email = String(form.get('email') ?? '')
    .trim()
    .slice(0, 200);
  const message = String(form.get('message') ?? '')
    .trim()
    .slice(0, 5000);
  const trap = String(form.get('company') ?? '');

  // Honeypot: bots fill hidden fields. Pretend success.
  if (trap) return { status: 'sent', id: 'ok' };

  const fields: Partial<Record<'name' | 'email' | 'message', string>> = {};
  if (name.length < 2) fields.name = 'tell me your name';
  if (!EMAIL_RE.test(email)) fields.email = 'that email looks off';
  if (message.length < 10) fields.message = 'a little more detail, please (10+ chars)';
  if (Object.keys(fields).length) {
    return {
      status: 'error',
      message: 'validation failed',
      fields,
      values: { name, email, message },
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { status: 'fallback', mailto: mailtoFor(name, email, message) };

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>',
      to: process.env.CONTACT_TO_EMAIL ?? profile.email,
      replyTo: email,
      subject: `Portfolio: ${name}`,
      text: `${message}\n\n— ${name} <${email}>`,
    });
    if (error || !data) return { status: 'fallback', mailto: mailtoFor(name, email, message) };
    return { status: 'sent', id: data.id };
  } catch {
    return { status: 'fallback', mailto: mailtoFor(name, email, message) };
  }
}
