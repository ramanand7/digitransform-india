// src/pages/Contact.jsx
import React, { useState } from 'react';
import { COMPANY } from '../data/siteData';
import AnimatedSection from '../components/ui/AnimatedSection';
import Icon from '../components/ui/Icon';
import styles from './Contact.module.css';

const SERVICES_OPTIONS = [
  'Website Development',
  'Mobile App Development',
  'E-commerce Setup',
  'Digital Business Setup',
  'Business Automation',
  'Monthly Maintenance',
  'Not Sure Yet — Need Advice',
];

const ContactInfoItem = ({ icon, label, value, href }) => (
  <div className={styles.contactItem}>
    <div className={styles.contactIcon}>
      <Icon name={icon} size={17} color="var(--accent)" />
    </div>
    <div>
      <div className={styles.contactLabel}>{label}</div>
      {href ? (
        <a href={href} className={styles.contactValue}>{value}</a>
      ) : (
        <div className={styles.contactValue}>{value}</div>
      )}
    </div>
  </div>
);

const Contact = () => {
  const [form, setForm] = useState({ name: '', business: '', phone: '', city: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (form.phone && !/^[+\d\s\-()]{8,16}$/.test(form.phone)) e.phone = 'Enter a valid phone number';
    if (!form.service) e.service = 'Please select a service';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* Header */}
      <section className={styles.header}>
        <div className={styles.headerBg}></div>
        <div className={styles.headerGrid}></div>
        <div className={`container ${styles.headerContent}`}>
          <AnimatedSection>
            <span className="eyebrow" style={{ color: 'rgba(255,255,255,0.6)' }}>Contact Us</span>
            <h1 className={styles.headerTitle}>
              Let's talk about<br /><span>your business</span>
            </h1>
            <p className={styles.headerSub}>
              We respond to all enquiries within 2 hours during business hours. No automated replies — a real person will get back to you.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main */}
      <section className="section">
        <div className="container">
          <div className={styles.layout}>
            {/* Form */}
            <AnimatedSection direction="left" className={styles.formWrap}>
              {submitted ? (
                <div className={styles.success}>
                  <div className={styles.successIcon}>
                    <Icon name="Check" size={30} color="white" strokeWidth={2.5} />
                  </div>
                  <h3>Enquiry Sent!</h3>
                  <p>
                    Thank you, {form.name}! We've received your enquiry and will respond within 2 hours.
                    Check WhatsApp — we may reach out there for a faster response.
                  </p>
                  <a
                    href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Hi, I just submitted an enquiry. My name is ${form.name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ marginTop: 8 }}
                  >
                    Also Message on WhatsApp
                  </a>
                </div>
              ) : (
                <>
                  <div className={styles.formHeader}>
                    <h2 className={styles.formTitle}>Send Your Enquiry</h2>
                    <p className={styles.formSub}>Fill in the details below — we'll reply within 2 hours.</p>
                  </div>
                  <form onSubmit={handleSubmit} className={styles.form} noValidate>
                    <div className={styles.row}>
                      <div className={styles.field}>
                        <label htmlFor="name">Full Name *</label>
                        <input id="name" name="name" type="text" placeholder="Your full name" value={form.name} onChange={handleChange} className={errors.name ? styles.inputError : ''} autoComplete="name" />
                        {errors.name && <span className={styles.error}>{errors.name}</span>}
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="business">Business Name</label>
                        <input id="business" name="business" type="text" placeholder="Your business name" value={form.business} onChange={handleChange} autoComplete="organization" />
                      </div>
                    </div>
                    <div className={styles.row}>
                      <div className={styles.field}>
                        <label htmlFor="phone">Phone Number *</label>
                        <input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} className={errors.phone ? styles.inputError : ''} autoComplete="tel" />
                        {errors.phone && <span className={styles.error}>{errors.phone}</span>}
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="city">City</label>
                        <input id="city" name="city" type="text" placeholder="Delhi, Mumbai, Bangalore..." value={form.city} onChange={handleChange} autoComplete="address-level2" />
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="service">Service Interested In *</label>
                      <select id="service" name="service" value={form.service} onChange={handleChange} className={errors.service ? styles.inputError : ''}>
                        <option value="">Select a service...</option>
                        {SERVICES_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.service && <span className={styles.error}>{errors.service}</span>}
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="message">Brief Message <span className={styles.optional}>(Optional)</span></label>
                      <textarea id="message" name="message" rows={4} placeholder="Tell us a bit about your business and what you're looking for..." value={form.message} onChange={handleChange} />
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
                      {loading ? <><div className={styles.spinner}></div>Sending...</> : <><Icon name="MessageSquare" size={17} />Send My Enquiry</>}
                    </button>
                  </form>
                </>
              )}
            </AnimatedSection>

            {/* Sidebar */}
            <AnimatedSection direction="right" delay={0.15} className={styles.sidebar}>
              <div className={styles.waCta}>
                <div className={styles.waIcon}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <div className={styles.waLabel}>Prefer WhatsApp?</div>
                  <a href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(COMPANY.whatsappMsg)}`} target="_blank" rel="noopener noreferrer" className={styles.waLink}>
                    Chat with us directly →
                  </a>
                </div>
              </div>

              <div className={styles.contactInfoCard}>
                <h4 className={styles.contactInfoTitle}>Other Ways to Reach Us</h4>
                <div className={styles.contactItems}>
                  <ContactInfoItem icon="Phone" label="Call Us" value={COMPANY.phone} href={`tel:${COMPANY.phone}`} />
                  <ContactInfoItem icon="Mail" label="Email" value={COMPANY.email} href={`mailto:${COMPANY.email}`} />
                  <ContactInfoItem icon="Clock" label="Business Hours" value={COMPANY.hours} />
                  <ContactInfoItem icon="MapPin" label="Location" value={COMPANY.address} />
                </div>
              </div>

              <div className={styles.promise}>
                <div className={styles.promiseDot}></div>
                <p><strong>We respond within 2 hours</strong> during business hours. No bots — a real person will reply.</p>
              </div>

              <div className={styles.trustSignals}>
                {['Free consultation — no commitment', 'Transparent milestone-based pricing', '100% on-time delivery track record', 'Post-launch support included'].map((t, i) => (
                  <div key={i} className={styles.trustItem}>
                    <Icon name="Check" size={13} color="var(--green)" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className={styles.mapSection}>
        <div className="container">
          <AnimatedSection className={styles.mapCard}>
            <div className={styles.mapPlaceholder}>
              <div className={styles.mapIcon}>
                <Icon name="MapPin" size={32} color="var(--accent)" />
              </div>
              <h3>New Delhi, India</h3>
              <p>Serving businesses across Delhi NCR, Mumbai, Bangalore and beyond.</p>
              <a href="https://maps.google.com/?q=New+Delhi+India" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ marginTop: 16 }}>
                Open in Google Maps
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default Contact;
