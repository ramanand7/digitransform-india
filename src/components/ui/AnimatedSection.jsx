// src/components/ui/AnimatedSection.jsx
import React from 'react';
import { useInView } from '../../hooks/useInView';

const AnimatedSection = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  style = {},
}) => {
  const [ref, inView] = useInView();

  const transforms = {
    up: 'translateY(40px)',
    down: 'translateY(-40px)',
    left: 'translateX(-40px)',
    right: 'translateX(40px)',
    none: 'none',
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : transforms[direction],
        transition: `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;
