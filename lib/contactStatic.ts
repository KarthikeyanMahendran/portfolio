import { profile } from '@/content/profile';
import type { ContactState } from '@/app/actions/contact';

/**
 * Static-hosting stand-in for the contact server action (GitHub Pages has no server).
 * Swapped in by next.config.ts for the Pages build: validates, then hands back a
 * pre-filled mailto: link that ContactForm opens.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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

  const subject = `Portfolio: hello from ${name}`;
  const body = `${message}\n\n— ${name} <${email}>`;
  return {
    status: 'fallback',
    mailto: `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}
