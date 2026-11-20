'use client';

import { useActionState, useEffect, useId } from 'react';
import { sendMessage } from '@/app/actions/contact';
import type { ContactState } from '@/app/actions/contact';
import { emit } from '@/lib/events';
import styles from './Contact.module.css';

const initial: ContactState = { status: 'idle' };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const id = useId();
  const fieldErr = state.status === 'error' ? state.fields : undefined;
  const values = state.status === 'error' ? state.values : undefined;

  useEffect(() => {
    if (state.status === 'sent') emit('connection.packet', 'delivered');
    if (state.status === 'fallback') {
      emit('connection.packet', 'mailto');
      window.location.href = state.mailto;
    }
  }, [state]);

  if (state.status === 'sent') {
    return (
      <div className={styles.terminal} role="status">
        <p className={styles.line}>
          <span className={styles.ok}>[ok]</span> handshake complete
        </p>
        <p className={styles.line}>
          <span className={styles.ok}>[ok]</span> packet delivered
        </p>
        <p className={styles.line}>
          <span className={styles.dim}>→ I’ll reply to your inbox soon.</span>
        </p>
      </div>
    );
  }

  const fields = [
    { name: 'name', label: 'name', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'email', type: 'email', autoComplete: 'email' },
  ] as const;

  return (
    <form action={action} className={styles.terminal} noValidate aria-describedby={`${id}-status`}>
      <p className={styles.line}>
        <span className={styles.dim}>$ nc karthikeyan.os 443</span>
      </p>
      {fields.map((f) => (
        <div key={f.name} className={styles.field}>
          <label htmlFor={`${id}-${f.name}`} className={styles.label}>
            <span className={styles.prompt}>&gt;</span> {f.label}
          </label>
          <input
            id={`${id}-${f.name}`}
            name={f.name}
            type={f.type}
            autoComplete={f.autoComplete}
            required
            defaultValue={values?.[f.name]}
            className={styles.input}
            aria-invalid={Boolean(fieldErr?.[f.name])}
            aria-describedby={fieldErr?.[f.name] ? `${id}-${f.name}-err` : undefined}
          />
          {fieldErr?.[f.name] ? (
            <p id={`${id}-${f.name}-err`} className={styles.err}>
              [err] {fieldErr[f.name]}
            </p>
          ) : null}
        </div>
      ))}
      <div className={styles.field} data-wide>
        <label htmlFor={`${id}-message`} className={styles.label}>
          <span className={styles.prompt}>&gt;</span> message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          required
          defaultValue={values?.message}
          className={styles.input}
          aria-invalid={Boolean(fieldErr?.message)}
          aria-describedby={fieldErr?.message ? `${id}-message-err` : undefined}
        />
        {fieldErr?.message ? (
          <p id={`${id}-message-err`} className={styles.err}>
            [err] {fieldErr.message}
          </p>
        ) : null}
      </div>
      {/* Honeypot */}
      <div className={styles.trap} aria-hidden="true">
        <label>
          company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className={styles.submitRow}>
        <button type="submit" className={styles.submit} disabled={pending}>
          {pending ? 'transmitting…' : 'send packet ↵'}
        </button>
        <p id={`${id}-status`} className={styles.status} role="status">
          {pending ? '[..] opening connection' : null}
          {state.status === 'fallback' ? '[ok] opening your mail client…' : null}
          {state.status === 'error' && !fieldErr ? `[err] ${state.message}` : null}
        </p>
      </div>
    </form>
  );
}
