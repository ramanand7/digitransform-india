// src/components/ui/LeadMagnet.jsx
// Floating lead magnet strip — appears after 30s on homepage
import React, { useState, useEffect } from 'react';
import Icon from './Icon';
import styles from './LeadMagnet.module.css';

const LeadMagnet = () => {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [phone, setPhone] = useState('');

  useEffect(() => {
    try { if (sessionStorage.getItem('leadClosed')) return; } catch (e) {}
    const t = setTimeout(() => setShow(true), 30000);
    return () => clearTimeout(t);
  }, []);

  const handleDismiss = () => {
    setShow(false);
    setDismissed(true);
    try { sessionStorage.setItem('leadClosed', '1'); } catch (e) {}
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone.trim()) return;
    // Replace with real API call or EmailJS
    console.log('Lead captured:', phone);
    setSubmitted(true);
    setTimeout(handleDismiss, 3000);
  };

  if (dismissed || !show) return null;

  return (
    <div className={`${styles.strip} ${show ? styles.visible : ''}`}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.badge}>FREE</div>
          <div>
            <p className={styles.title}>5 Reasons Your Business Is Losing Customers Without a Website</p>
            <p className={styles.sub}>Get our free guide — sent instantly on WhatsApp</p>
          </div>
        </div>

        {submitted ? (
          <div className={styles.success}>
            <Icon name="Check" size={16} color="var(--green)" />
            <span>Sent! Check your WhatsApp.</span>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              type="tel"
              placeholder="Your WhatsApp number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={styles.input}
              required
            />
            <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
              Send Me the Guide
            </button>
          </form>
        )}

        <button className={styles.close} onClick={handleDismiss} aria-label="Dismiss">
          <Icon name="X" size={16} color="white" />
        </button>
      </div>
    </div>
  );
};

export default LeadMagnet;
