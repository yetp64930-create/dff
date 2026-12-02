import { freeResources } from '@/data/resources';
import { whatsappLink } from '@/lib/site';
import { FileText, BookOpen, CheckSquare, Lightbulb, Download, ArrowUpRight } from 'lucide-react';

export function FreeResources() {
  const iconMap: Record<string, any> = {
    'gic1-samples': FileText,
    'command-words': BookOpen,
    'gic2-checklist': CheckSquare,
    'interview-tips': Lightbulb,
  };

  return (
    <section className="section-resources" id="resources">
      <div className="wrap">
        <div className="section-head">
          <div className="badge-pill badge-emerald">
            <span className="pulse-dot" />
            <span>Free Resources</span>
          </div>
          <h2>
            Helpful Resources for <br />
            <span className="text-gradient">NEBOSH Students</span>
          </h2>
          <div style={{ margin: '8px 0 14px' }}>
            <span className="sticker-handwritten">
              Learn • Apply • Succeed <span>↗</span>
            </span>
          </div>
          <p>
            Access curated study guides, model answers, and practical checklists designed to support
            your independent preparation.
          </p>
        </div>

        <div className="resources-grid">
          {freeResources.map((item) => {
            const IconComponent = iconMap[item.id] || FileText;

            return (
              <div className="resource-card" key={item.id}>
                {/* Top Badge & Icon */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div
                    className="resource-icon-wrap"
                    style={{ backgroundColor: `${item.color}15`, color: item.color }}
                  >
                    <IconComponent size={24} />
                  </div>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      padding: '3px 9px',
                      borderRadius: 99,
                      backgroundColor: `${item.color}12`,
                      color: item.color,
                      textTransform: 'uppercase',
                    }}
                  >
                    {item.badge}
                  </span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, marginBottom: 12 }}>
                  {item.fileHint}
                </div>

                <a
                  href={whatsappLink(`Hello Safety Help, I would like to request the free PDF: "${item.title}". Please send it to me on WhatsApp!`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resource-btn"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                >
                  <FileText size={14} />
                  <span>Request Free PDF</span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

