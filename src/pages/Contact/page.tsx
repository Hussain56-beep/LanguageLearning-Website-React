import { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      setError('Please fill in all fields.');
      return;
    }
    if (!form.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="page">
        <div className="form-container" style={{ textAlign: 'center', alignItems: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>✅</div>
          <h2>Message Sent!</h2>
          <p>Thank you, <strong>{form.name}</strong>! We've received your message and will get back to you within 24 hours.</p>
          <button className="lg-button" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}>
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Contact Us</h1>
      <p>Have a question or need help? We'd love to hear from you.</p>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', width: '100%', maxWidth: '1000px', justifyContent: 'center' }}>
        <div className="form-container" style={{ flex: '1', minWidth: '300px', maxWidth: '480px' }}>
          <h2>Send a Message</h2>

          {error && (
            <p style={{ color: 'var(--brand-accent-color)', fontWeight: 600 }}>⚠️ {error}</p>
          )}

          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="How can we help?"
                value={form.subject}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
              />
            </div>
            <button type="submit" style={{ width: '100%', marginTop: '8px' }}>
              Send Message
            </button>
          </form>
        </div>

        <div style={{ flex: '1', minWidth: '260px', maxWidth: '320px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="card">
            <h3>📧 Email</h3>
            <p>support@linguaconnect.com</p>
          </div>
          <div className="card">
            <h3>📞 Phone</h3>
            <p>+1 (555) 123-4567</p>
          </div>
          <div className="card">
            <h3>🕐 Support Hours</h3>
            <p>Mon – Fri: 9 AM – 6 PM (UTC)</p>
          </div>
          <div className="card">
            <h3>🌐 Social Media</h3>
            <p>
              <a href="#" className="link-button">Twitter</a>
              {' · '}
              <a href="#" className="link-button">Facebook</a>
              {' · '}
              <a href="#" className="link-button">Instagram</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
