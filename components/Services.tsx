import { services } from '@/data/services';
import { whatsappLink } from '@/lib/site';
import { BookOpen, FileCheck2, Users, FileText, ArrowUpRight } from 'lucide-react';

export function Services() {
  return (
    <section className="section-services" id="services">
      <div className="wrap">
        <div className="section-head" style={{ marginBottom: 36 }}>
          <div className="badge-pill badge-emerald">
            <span className="pulse-dot" />
            <span>Core Expertise</span>
          </div>
          <h2>Our Services</h2>
          <p>
            Targeted exam support, report guidance, and Gulf CV writing for occupational health and safety professionals.
          </p>
        </div>

        {/* Four compact services arranged in one vertical column */}
        <div className="compact-services-list">
          {services.map((item) => (
            <article className="compact-service-row" key={item.id}>
              {/* Small Photo with Icon Badge */}
              <div className="compact-service-media">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="compact-service-thumb"
                  width={110}
                  height={110}
                />
                <div
                  className="compact-icon-badge"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                >
                  {item.iconType === 'book' && <BookOpen size={16} color="#ffffff" />}
                  {item.iconType === 'report' && <FileCheck2 size={16} color="#ffffff" />}
                  {item.iconType === 'interview' && <Users size={16} color="#ffffff" />}
                  {item.iconType === 'document' && <FileText size={16} color="#ffffff" />}
                </div>
              </div>

              {/* Service Info: Name & Single Sentence */}
              <div className="compact-service-details">
                <h3 className="compact-service-title">{item.title}</h3>
                <p className="compact-service-sentence">{item.sentence}</p>
              </div>

              {/* Fee or Offer */}
              <div className="compact-service-fee-wrap">
                <span className="compact-service-fee" style={{ color: item.color, borderColor: `${item.color}35`, backgroundColor: `${item.color}10` }}>
                  {item.fee}
                </span>
              </div>

              {/* Action Enquiry Button */}
              <div className="compact-service-action">
                <a
                  href={whatsappLink(item.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-emerald compact-service-btn"
                >
                  <span>{item.buttonText}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
