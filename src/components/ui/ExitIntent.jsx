// src/components/ui/ExitIntent.jsx
// Shows when user moves mouse toward top of window (desktop) or after 45s (mobile)
import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import styles from './ExitIntent.module.css';

const ExitIntent = () => {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const dismiss = useCallback(() => {
    setShow(false);
    setDismissed(true);
    try { sessionStorage.setItem('exitDismissed', '1'); } catch (e) {}
  }, []);

  useEffect(() => {
    // Don't show if already dismissed this session
    try {
      if (sessionStorage.getItem('exitDismissed')) return;
    } catch (e) {}

    // Desktop: mouse leaves top of viewport
    const handleMouseLeave = (e) => {
      if (e.clientY <= 10 && !dismissed) {
        setShow(true);
      }
    };

    // Mobile: show after 45 seconds of browsing
    const mobileTimer = setTimeout(() => {
      if (!dismissed && window.innerWidth <= 768) setShow(true);
    }, 45000);

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(mobileTimer);
    };
  }, [dismissed]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') dismiss(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [dismiss]);

  if (!show) return null;

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && dismiss()}>
      <div className={styles.modal}>
        <button className={styles.close} onClick={dismiss} aria-label="Close">
          <Icon name="X" size={18} color="var(--text-secondary)" />
        </button>

        <div className={styles.icon}>🎁</div>
        <h3 className={styles.title}>Before you go —</h3>
        <p className={styles.subtitle}>
          Get a <strong>free website audit</strong> for your business.
          We'll tell you exactly what's stopping customers from finding you online.
        </p>
        <p className={styles.promise}>No cost. No commitment. Takes 2 minutes.</p>

        <div className={styles.actions}>
          <Link to="/contact" className="btn btn-primary btn-lg" onClick={dismiss} style={{ width: '100%', justifyContent: 'center' }}>
            <Icon name="MessageSquare" size={17} />
            Yes, Audit My Business
          </Link>
          <button className={styles.skip} onClick={dismiss}>
            No thanks, I'll pass
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExitIntent;
