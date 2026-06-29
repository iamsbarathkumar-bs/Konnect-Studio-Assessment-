import React, { useEffect, useState, useRef } from 'react';
import { CalendarRange, ExternalLink, Loader2 } from 'lucide-react';

const CalendlyEmbed = ({ calendlyUrl = "https://calendly.com/acme" }) => {
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    // Clear any existing iframe before injecting a new one (handles re-renders)
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }

    const script = document.createElement('script');
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    
    script.onload = () => {
      setLoading(false);
      if (window.Calendly && containerRef.current) {
        window.Calendly.initInlineWidget({
          url: calendlyUrl,
          parentElement: containerRef.current,
          prefill: {},
          utm: {}
        });
      }
    };

    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [calendlyUrl]);

  return (
    <div className="cal-embed-container">
      <div className="cal-header">
        <div className="cal-title-wrapper">
          <CalendarRange className="cal-title-icon" size={20} />
          <div>
            <h3 className="cal-title">Live Scheduling Embed</h3>
            <p className="cal-subtitle">Embedded scheduling widget with live booking access.</p>
          </div>
        </div>
        <a 
          href={calendlyUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="cal-external-link"
        >
          <span>Open Full Page</span>
          <ExternalLink size={14} />
        </a>
      </div>

      <div className="cal-frame-wrapper" style={{ backgroundColor: '#ffffff', height: '700px', position: 'relative' }}>
        {loading && (
          <div className="cal-loading-overlay" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Loader2 className="animate-spin" size={32} />
            <p style={{ marginLeft: '8px' }}>Loading scheduler...</p>
          </div>
        )}
        <div 
          ref={containerRef}
          style={{ minWidth: '320px', height: '100%', width: '100%' }}
        />
      </div>
    </div>
  );
};

export default CalendlyEmbed;
