'use client';

import { metrics } from '@/data/metrics';
import { GraduationCap, Users, Star, Globe, CheckCircle2 } from 'lucide-react';

export function StudentResults() {
  return (
    <section className="student-results-top-bar" id="results" aria-label="Student Results & Statistics">
      <div className="wrap">
        <div className="results-top-intro">
          <div className="badge-pill badge-emerald compact-badge">
            <span className="pulse-dot" />
            <CheckCircle2 size={13} className="text-emerald" />
            <span>Verified Student Results</span>
          </div>
          <h2 className="results-top-heading">Our Track Record at a Glance</h2>
        </div>

        <div className="results-compact-grid">
          {metrics.map((item) => (
            <div className="result-compact-item" key={item.id}>
              <div className="result-icon-circle">
                {item.icon === 'graduation' && <GraduationCap size={20} />}
                {item.icon === 'users' && <Users size={20} />}
                {item.icon === 'star' && <Star size={20} />}
                {item.icon === 'globe' && <Globe size={20} />}
              </div>
              <div className="result-text-group">
                <span className="result-metric-val">{item.value}</span>
                <span className="result-metric-lbl">{item.label}</span>
                <span className="result-metric-sub">{item.sublabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

