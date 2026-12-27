export function contactParams(values, recipient) {
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim() || 'Portfolio inquiry';
  // Support the live EmailJS Contact Us template and the original custom fields.
  return {
    name,
    email,
    title: subject,
    time: new Date().toUTCString(),
    from_name: name,
    from_email: email,
    reply_to: email,
    to_email: recipient,
    subject,
    message: `${values.message.trim()}\n\nContact email: ${email}`,
  };
}
