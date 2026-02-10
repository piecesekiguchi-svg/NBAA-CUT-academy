import React from 'react';
import { FEATURES } from '../constants';
import FeatureCard from './FeatureCard';

const FeatureList: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-nba-black relative">
       <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">
              NBA online advance<br/>
              <span className="text-nba-gold">でできること</span>
            </h2>
            <p className="text-neutral-500 mt-4">
                上手くなる流れをそのまま仕組みにしています。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
            {FEATURES.map((feature) => (
                <FeatureCard key={feature.id} {...feature} />
            ))}
          </div>
       </div>
    </section>
  );
};

export default FeatureList;