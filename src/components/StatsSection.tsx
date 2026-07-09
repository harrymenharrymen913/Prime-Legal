import React, { useState, useEffect } from 'react';
import { Users, Hourglass, Scale, Landmark } from 'lucide-react';

interface StatItem {
  id: string;
  target: number;
  suffix: string;
  label: string;
  icon: React.ComponentType<any>;
}

export default function StatsSection() {
  const statsData: StatItem[] = [
    { id: 'clients', target: 1500, suffix: '+', label: 'Clients Served', icon: Users },
    { id: 'experience', target: 25, suffix: '+', label: 'Years Experience', icon: Hourglass },
    { id: 'success', target: 98, suffix: '%', label: 'Success Rate', icon: Scale },
    { id: 'attorneys', target: 40, suffix: '+', label: 'Professional Attorneys', icon: Landmark }
  ];

  const [counts, setCounts] = useState<Record<string, number>>({
    clients: 0,
    experience: 0,
    success: 0,
    attorneys: 0
  });

  useEffect(() => {
    const duration = 1500; // ms
    const intervalTime = 30; // ms
    const steps = duration / intervalTime;

    const timer = setInterval(() => {
      setCounts((prev) => {
        const next = { ...prev };
        let finished = true;

        statsData.forEach((stat) => {
          const increment = stat.target / steps;
          if (next[stat.id] < stat.target) {
            next[stat.id] = Math.min(stat.target, Math.ceil(next[stat.id] + increment));
            finished = false;
          }
        });

        if (finished) {
          clearInterval(timer);
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-navy text-white relative overflow-hidden border-y border-gold/10">
      {/* Background radial gold glow for ambient premium aesthetic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {statsData.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.id} className="text-center space-y-3 group">
                {/* Floating animated icon outline */}
                <div className="p-3 bg-white/5 border border-white/10 text-gold rounded-2xl w-fit mx-auto group-hover:scale-110 group-hover:border-gold/30 transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl md:text-5xl font-serif font-extrabold text-gold tracking-tight select-none">
                    {counts[stat.id]}
                    {stat.suffix}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-gray-300 mt-1 uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
