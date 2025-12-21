import React from 'react';
//import './Hero.css'; // Рекомендую вынести стили в отдельный файл


function Hero() {
  return (
    <section
      id="hero"
      className="hero-section"
      style={{
        backgroundColor: '#FDFBF7',
        color: '#0D1F08',
        padding: '5rem 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* SVG Background Lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          opacity: 0.2,
          pointerEvents: 'none',
        }}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L400,300" stroke="#0D1F08" strokeWidth="1" fill="none" />
          <path d="M400,300 L900,100" stroke="#0D1F08" strokeWidth="1" fill="none" />
          <path d="M900,100 L1200,400" stroke="#0D1F08" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'flex-start' }}>
          {/* Left: Image + Contact */}
          <div className="hero-left-column">
            <div className="hero-image-wrapper" style={{ marginBottom: '2rem', display: "flex", justifyContent: "end" }}>
              <div className="hero-polygon-image" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 20% 100%)', maxWidth: '350px', marginRight: "80px" }}>
                <img
                  src="/assets/images/hero-person.png"
                  alt="IT Consulting"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>
            <div className="hero-contact-left">
              <p style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem', marginLeft: "200px"}}>
                Viktoriia Vasylieva
              </p>
              <p style={{ fontSize: '1.1rem', marginLeft: "200px"}}>
                Winchern-Str. 6,<br />
                04318 Leipzig
              </p>
            </div>
          </div>

          {/* Right: Content */}
          <div className="hero-content-wrapper">
            <h1 className="hero-main-title" style={{ fontSize: '3.5rem', fontWeight: '700', marginBottom: '2rem' }}>
              IT-Consulting
            </h1>
            <div
              className="hero-text-box"
              style={{
                color: 'black',
                padding: '2.5rem 3rem',
                maxWidth: '600px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
              }}
            >
              <p style={{ fontSize: '1.25rem', lineHeight: '1.6' }}>
                Отут текст НА НЕМЕЦКОМ<br />
                С сайта RIIT<br />
                У меня нет доступа
              </p>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div
          className="hero-footer-info"
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '6rem',
            paddingTop: '3rem',
            borderTop: '1px solid rgba(13, 31, 8, 0.2)',
            flexWrap: 'wrap',
            gap: '2rem',
          }}
        >
          <div className="hero-contact-right">
            <div
              className="hero-contact-columns"
              style={{ display: 'flex', justifyContent: "center", gap: "10px", fontSize: '1.1rem' }}
            >
              <div className="hero-contact-col-labels" style={{ textAlign: 'right', opacity: 0.7 }}>
                <span className="label" style={{ display: 'block' }}>Tel</span>
                <span className="label" style={{ display: 'block' }}>e-mail</span>
              </div>
              <div className="hero-contact-col-values">
                <span className="value" style={{ display: 'block' }}>+4915125380183</span>
                <span className="value" style={{ display: 'block' }}>
                  <a href="mailto:viktoriia.leipzig@gmail.com" style={{ color: '#8b5cf6', textDecoration: 'underline' }}>
                    viktoriia.leipzig@gmail.com
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;