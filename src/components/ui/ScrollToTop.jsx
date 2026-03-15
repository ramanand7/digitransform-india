// src/components/ui/ScrollToTop.jsx
import React, { useState, useEffect } from 'react';
import Icon from './Icon';
import styles from './ScrollToTop.module.css';

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollUp = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <button
      className={`${styles.btn} ${visible ? styles.show : ''}`}
      onClick={scrollUp}
      aria-label="Scroll to top"
    >
      <Icon name="ChevronDown" size={20} color="white" style={{ transform: 'rotate(180deg)' }} />
    </button>
  );
};

export default ScrollToTop;
