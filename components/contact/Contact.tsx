import { profile } from '@/content/profile';
import { Section } from '@/components/ui/Section';
import { ContactForm } from './ContactForm';
import styles from './Contact.module.css';

export function Contact() {
  const links = [
    { label: 'email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'linkedin', value: 'in/karthikeyan-mahendran', href: profile.links.linkedin.href },
    ...profile.links.github.map((g) => ({ label: 'github', value: g.label, href: g.href })),
  ];

  return (
    <Section
      id="contact"
      title="Open a connection"
      lede="Hiring, collaborating, or just want to talk systems? Send a packet."
    >
      <div className={styles.grid}>
        <ContactForm />
        <ul className={styles.links} role="list">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                className={styles.link}
              >
                <span className={styles.linkLabel}>{l.label}</span>
                <span>{l.value}</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.resume.href}
              download={profile.resume.fileName}
              className={styles.link}
            >
              <span className={styles.linkLabel}>résumé</span>
              <span>Download PDF ↓</span>
            </a>
          </li>
        </ul>
      </div>
    </Section>
  );
}
