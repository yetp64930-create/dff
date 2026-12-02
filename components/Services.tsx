import { services } from '@/data/services';
import { whatsappLink } from '@/lib/site';
import { BookOpen, FileCheck2, Users, FileText, ArrowUpRight } from 'lucide-react';

export function Services() {
  return (
    <section className="section-services" id="services">
      <div className="wrap">
        <div className="section-head" style={{ marginBottom: 40 }}>
          <div className="badge-pill badge-blue">
            <span className="pulse-dot" />
            <span>Core Expertise</span>
          </div>
          <h2>Our Services</h2>
          <p>
            Targeted exam support, report guidance, and Gulf CV writing for occupational health and safety professionals.
          </p>
        </div>

        {/* Four premium service cards in one vertical column */}
        <div className="compact-services-list">
          {services.map((item) => (
            <article className="compact-service-row" key={item.id}>
              {/* Aligned Photo + Icon Badge */}
              <div className="compact-service-media">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="compact-service-thumb"
                  width={120}
                  height={96}
                />
                <div
                  className="compact-icon-badge"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                >
                  {item.iconType === 'book' && <BookOpen size={15} color="#ffffff" />}
                  {item.iconType === 'report' && <FileCheck2 size={15} color="#ffffff" />}
                  {item.iconType === 'interview' && <Users size={15} color="#ffffff" />}
                  {item.iconType === 'document' && <FileText size={15} color="#ffffff" />}
                </div>
              </div>

              {/* Service Name & Sentence */}
              <div className="compact-service-details">
                <h3 className="compact-service-title">{item.title}</h3>
                <p className="compact-service-sentence">{item.sentence}</p>
              </div>

              {/* Aligned Price / Offer Pill: Only 14,999 pkr */}
              <div className="compact-service-fee-wrap">
                <div className="compact-service-fee">
                  {item.pricePrefix && (
                    <span className="fee-prefix-word">{item.pricePrefix}</span>
                  )}
                  <span className="fee-amount-value">{item.priceValue}</span>
                  {item.currency && (
                    <span className="fee-currency-label">{item.currency}</span>
                  )}
                </div>
              </div>

              {/* WhatsApp Enquiry Button */}
              <div className="compact-service-action">
                <a
                  href={whatsappLink(item.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-emerald compact-service-btn"
                >
                  <span>{item.buttonText}</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
