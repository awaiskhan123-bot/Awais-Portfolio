import React, { useState } from 'react';
import { Mail, Phone, MapPin, Globe, Send, CheckCircle2, AlertCircle, Linkedin, Github } from 'lucide-react';
import { PROFILE, SOCIALS } from '../data';

export default function Contact() {
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    // clear old status as soon as the user starts typing again
    if (formStatus.message) setFormStatus({ type: '', message: '' });
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();

    // Client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus({ type: 'error', message: 'Please fill in all required fields before submitting.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setIsSubmitting(true);
    setFormStatus({ type: '', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '9dac8dc9-9dd0-4e95-bfe5-c5f6e2de6e15',
          name: formData.name,
          email: formData.email,
          subject: formData.subject || `Portfolio Inquiry from ${formData.name}`,
          message: formData.message,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Submission service returned an error');
      }

      setFormStatus({
        type: 'success',
        message: 'Your message was sent successfully. Thank you! I will get back to you soon.'
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setFormStatus({
        type: 'error',
        message: `Your message could not be sent. Please email me directly at ${PROFILE.email}.`
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-shell reveal-on-scroll">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Get In Touch</span>
          <h2>Let us Build Something Impactful</h2>
          <p className="section-desc">
            Whether you have an AI/ML engineering opportunity, research collaboration, or technical project in mind, I look forward to connecting.
          </p>
        </div>

        <div className="contact-layout">
          {/* Contact Direct Info Cards */}
          <div className="contact-list">
            <div className="contact-item glass-panel">
              <div className="contact-icon">
                <Mail size={20} />
              </div>
              <div className="contact-item-info">
                <h4>Direct Email</h4>
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                <span className="contact-hint">Response time &lt; 24h</span>
              </div>
            </div>

            <div className="contact-item glass-panel">
              <div className="contact-icon">
                <Phone size={20} />
              </div>
              <div className="contact-item-info">
                <h4>Phone &amp; WhatsApp</h4>
                <a href={`tel:${PROFILE.phone}`}>{PROFILE.phone}</a>
                <span className="contact-hint">GMT+5 (Karachi Timezone)</span>
              </div>
            </div>

            <div className="contact-item glass-panel">
              <div className="contact-icon">
                <MapPin size={20} />
              </div>
              <div className="contact-item-info">
                <h4>Location</h4>
                <p>{PROFILE.location}</p>
                <span className="contact-hint">Available for remote &amp; hybrid roles</span>
              </div>
            </div>

            <div className="contact-item glass-panel">
              <div className="contact-icon">
                <Globe size={20} />
              </div>
              <div className="contact-item-info">
                <h4>Spoken Languages</h4>
                <p>{PROFILE.languages.join(' • ')}</p>
                <span className="contact-hint">Multilingual communication</span>
              </div>
            </div>

            {/* Quick Social Connect */}
            <div className="contact-social-card glass-panel">
              <h4>Professional Profiles</h4>
              <div className="contact-social-buttons">
                <a
                  href={SOCIALS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-button btn-sm"
                >
                  <Github size={15} /> GitHub Profile
                </a>
                <a
                  href={SOCIALS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-button btn-sm"
                >
                  <Linkedin size={15} /> LinkedIn Profile
                </a>
              </div>
            </div>
          </div>

          {/* Contact Interactive Form */}
          <form className="contact-form glass-panel" onSubmit={handleFormSubmit} noValidate>
            <div className="field-row">
              <label>
                <span>Full Name *</span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Muhammad Awais "
                  required
                />
              </label>

              <label>
                <span>Email Address *</span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. awais@example.com"
                  required
                />
              </label>
            </div>

            <label>
              <span>Subject</span>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. AI/ML Engineering Collaboration"
              />
            </label>

            <label>
              <span>Message *</span>
              <textarea
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your project, timeline, or engineering opportunity..."
                required
              ></textarea>
            </label>

            <button
              type="submit"
              className="primary-button submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="button-spinner"></span> Sending...
                </>
              ) : (
                <>
                  <Send size={16} /> Send Direct Message
                </>
              )}
            </button>

            {/* "visible" class is required, otherwise the CSS keeps it hidden (opacity: 0) */}
            <div
              className={`form-status ${formStatus.type} ${formStatus.message ? 'visible' : ''}`}
              role="alert"
              aria-live="polite"
              style={formStatus.message ? undefined : { display: 'none' }}
            >
              {formStatus.type === 'success' ? (
                <CheckCircle2 size={18} />
              ) : (
                <AlertCircle size={18} />
              )}
              <span>{formStatus.message}</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}