import { useRef, useState } from 'react';
import { contactParams } from '../../data/contactParams.js';
import { contactContent, sectionHeadings, labels } from '../../data/siteContent.js';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';

const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  recipient: import.meta.env.VITE_EMAILJS_RECIPIENT,
};

const initialFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = 'Please enter your full name.';
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Enter an email address like name@example.com.';
  }
  if (!values.subject.trim()) errors.subject = 'Please enter a subject.';
  if (!values.message.trim()) errors.message = 'Please enter a message.';

  return errors;
}

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
  const [formValues, setFormValues] = useState(initialFormValues);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formStatus, setFormStatus] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const formRef = useRef(null);
  const submissionLock = useRef(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactContent.email);
      setCopyStatus(labels.copySuccess);
    } catch {
      setCopyStatus(labels.copyFallback);
    }
  }

  function updateField(event) {
    const { name, value } = event.currentTarget;
    setFormValues((current) => ({ ...current, [name]: value }));
    setFormStatus(null);
    setFieldErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  async function sendMessage(event) {
    event.preventDefault();
    if (submissionLock.current) return;

    const errors = validateForm(formValues);
    setFieldErrors(errors);
    setFormStatus(null);

    if (Object.keys(errors).length > 0) {
      setFormStatus({ type: 'error', message: contactContent.form.validationError });
      formRef.current?.elements.namedItem(Object.keys(errors)[0])?.focus();
      return;
    }

    const { serviceId, templateId, publicKey, recipient } = emailjsConfig;
    if (!serviceId || !templateId || !publicKey || !recipient) {
      setFormStatus({ type: 'error', message: contactContent.form.configurationError });
      return;
    }

    submissionLock.current = true;
    setIsSending(true);

    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(
        serviceId,
        templateId,
        contactParams(formValues, recipient),
        { publicKey },
      );
      setFormValues(initialFormValues);
      setFieldErrors({});
      setFormStatus({ type: 'success', message: contactContent.form.successMessage });
    } catch {
      setFormStatus({ type: 'error', message: contactContent.form.sendError });
    } finally {
      submissionLock.current = false;
      setIsSending(false);
    }
  }

  return (
    <section id="contact">
      <div className="contact">
        <div className="invitation">
          <Reveal as="h2">{sectionHeadings.contact.title}</Reveal>
          <Reveal className="flight" aria-hidden="true">
            <svg viewBox="0 0 440 176" fill="none">
              <path className="flight-line" d="M4 121C85 164 192 84 144 63C96 42 85 206 268 103" stroke="currentColor" strokeWidth="2" strokeDasharray="6 7"/>
              <g className="plane">
                <path fill="#ac3812" d="M229 68 419 13 292 145 281 95Z"/>
                <path fill="#ff9156" d="M219 65 419 13 281 95Z"/>
                <path fill="#702507" d="M292 145 307 103 349 118Z"/>
                <path fill="#ed5a1a" d="M303 101 419 13 371 158Z"/>
                <path stroke="#ffb680" strokeWidth="2" d="M219 65 419 13 303 101"/>
              </g>
            </svg>
          </Reveal>
          <p className="muted">{contactContent.description}</p>
          <div className="soc">
            {contactContent.actions.map((action) => (
              action.action === 'copy'
                ? <Button key={action.label} onClick={copyEmail}>{action.label}</Button>
                : (
                  <Button
                    key={action.label}
                    href={action.href}
                    primary={action.primary}
                    target={action.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={action.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  >
                    {action.label}
                  </Button>
                )
            ))}
          </div>
          <span role="status">{copyStatus}</span>
        </div>
        <form
          aria-label={contactContent.form.formLabel}
          aria-busy={isSending}
          className="contact-form"
          ref={formRef}
          onSubmit={sendMessage}
          noValidate
        >
          <h3 className="contact-field-wide">Send a message</h3>
          <div className="contact-field">
            <label htmlFor="contact-name">{contactContent.form.nameLabel} <span aria-hidden="true">*</span></label>
            <input
              autoComplete="name"
              id="contact-name"
              name="name"
              type="text"
              value={formValues.name}
              onChange={updateField}
              maxLength={100}
              disabled={isSending}
              required
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
            />
            {fieldErrors.name && <span className="contact-field-error" id="contact-name-error">{fieldErrors.name}</span>}
          </div>
          <div className="contact-field">
            <label htmlFor="contact-email">{contactContent.form.emailLabel} <span aria-hidden="true">*</span></label>
            <input
              autoComplete="email"
              onBlur={event => {
                const value = event.currentTarget.value.trim();
                if (value && !emailPattern.test(value)) {
                  setFieldErrors(current => ({ ...current, email: validateForm(formValues).email }));
                }
              }}
              id="contact-email"
              name="email"
              type="email"
              value={formValues.email}
              onChange={updateField}
              maxLength={254}
              disabled={isSending}
              required
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
            />
            {fieldErrors.email && <span className="contact-field-error" id="contact-email-error">{fieldErrors.email}</span>}
          </div>
          <div className="contact-field contact-field-wide">
            <label htmlFor="contact-subject">{contactContent.form.subjectLabel} <span aria-hidden="true">*</span></label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={formValues.subject}
              onChange={updateField}
              maxLength={150}
              disabled={isSending}
              required
              aria-invalid={Boolean(fieldErrors.subject)}
              aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
            />
            {fieldErrors.subject && <span className="contact-field-error" id="contact-subject-error">{fieldErrors.subject}</span>}
          </div>
          <div className="contact-field contact-field-wide">
            <label htmlFor="contact-message">{contactContent.form.messageLabel} <span aria-hidden="true">*</span></label>
            <textarea
              id="contact-message"
              name="message"
              value={formValues.message}
              onChange={updateField}
              maxLength={5000}
              rows={4}
              disabled={isSending}
              required
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
            />
            {fieldErrors.message && <span className="contact-field-error" id="contact-message-error">{fieldErrors.message}</span>}
          </div>
          <div
            className={`contact-form-status${formStatus ? ` ${formStatus.type}` : ''}`}
            role={formStatus?.type === 'error' ? 'alert' : 'status'}
            aria-live={formStatus?.type === 'error' ? 'assertive' : 'polite'}
            aria-atomic="true"
          >
            {formStatus?.message || ''}
          </div>
          <div className="contact-form-submit">
            <Button className="contact-submit-button" primary type="submit" disabled={isSending}>
              {isSending ? contactContent.form.sendingLabel : contactContent.form.submitLabel}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
