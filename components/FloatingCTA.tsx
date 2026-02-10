import React, { useState, useEffect } from 'react';
import { PAYMENT_URL } from '../constants';

const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/90 to-transparent z-50 transition-transform duration-500 transform ${isVisible ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <div className="max-w-md mx-auto">
        <a 
          href={PAYMENT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-nba-gold hover:bg-yellow-500 text-nba-black font-bold text-center py-4 rounded-full shadow-[0_0_20px_rgba(197,160,89,0.3)] transition-all transform hover:scale-105"
        >
          今すぐ申し込む
        </a>
      </div>
    </div>
  );
};

export default FloatingCTA;