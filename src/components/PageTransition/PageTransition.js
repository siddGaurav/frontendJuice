import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import anime from 'animejs';
import './PageTransition.css';

const PageTransition = ({ children }) => {
  const location = useLocation();
  const pageRef = useRef(null);

  useEffect(() => {
    if (pageRef.current) {
      // Fade in animation
      anime({
        targets: pageRef.current,
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 600,
        easing: 'easeOutExpo'
      });
    }
  }, [location.pathname]);

  return (
    <div ref={pageRef} className="page-transition">
      {children}
    </div>
  );
};

export default PageTransition;
