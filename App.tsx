import React from 'react';
import Hero from './components/Hero';
import FounderMessage from './components/FounderMessage';
import FeatureList from './components/FeatureList';
import Conclusion from './components/Conclusion';
import FloatingCTA from './components/FloatingCTA';
import { PAYMENT_URL } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-nba-gold selection:text-black font-sans">
      <Hero />
      
      <FounderMessage />
      
      <FeatureList />
      
      <Conclusion />

      <section className="py-24 px-4 bg-black text-center">
        <div className="max-w-xl mx-auto border border-nba-gold/30 p-8 md:p-12 rounded-lg bg-neutral-900/30">
          <h3 className="text-2xl font-serif text-white mb-6">
            本気で変わりたいあなたへ
          </h3>
          <p className="text-neutral-400 mb-8 text-sm">
             NBA Online Advanceへの参加はこちらから。<br/>
             決済完了後、会員限定コンテンツへアクセスできます。
          </p>
          <a 
            href={PAYMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full md:w-auto px-12 py-4 bg-nba-gold hover:bg-yellow-500 text-nba-black font-bold rounded-sm transition-all text-lg tracking-widest"
          >
            JOIN NOW
          </a>
        </div>
      </section>

      <footer className="py-8 bg-black border-t border-white/10 text-center text-xs text-neutral-600">
        <p>&copy; {new Date().getFullYear()} NBA Online Advance. All Rights Reserved.</p>
      </footer>

      <FloatingCTA />
    </div>
  );
};

export default App;