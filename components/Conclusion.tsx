import React from 'react';

const Conclusion: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-neutral-900 text-center">
      <div className="max-w-3xl mx-auto space-y-8">
        <h2 className="text-3xl md:text-5xl font-serif text-nba-gold mb-8 leading-tight">
          技術は<br />
          正しい環境と<br />
          正しい習慣で<br />
          必ず伸びる
        </h2>
        
        <div className="space-y-4 text-white text-lg font-light tracking-wide">
          <p>学び</p>
          <p>実践</p>
          <p>評価</p>
          <p>証明</p>
        </div>

        <p className="pt-8 text-neutral-400 leading-relaxed">
          この全てが揃った技術特化オンラインサロンです。<br />
          確実に上手くなりたい美容師のための<br />
          本気の場所を用意しています。
        </p>

        <p className="text-nba-gold text-xl font-serif pt-4">ARIGATO!</p>
      </div>
    </section>
  );
};

export default Conclusion;