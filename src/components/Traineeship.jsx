import React, { useState, useEffect } from 'react';
import graduatesData from '../data/graduates';

function Traineeship() {
  const [activeYear, setActiveYear] = useState('2025');

  useEffect(() => {
    const currentYear = new Date().getFullYear(); // 2025
    setActiveYear(String(currentYear));
  }, []);

  const years = ['2025', '2024', '2023', '2022'];

  const handleYearClick = (year) => {
    setActiveYear(year);
  };

  const currentGraduates = graduatesData[activeYear] || [];

  return (
    <section
      id="traineeship"
      className="traineeship-section"
      style={{
        backgroundColor: '#0D1F08', 
        color: 'white',
        padding: '8rem 0',
      }}
    >
      <div
        className="container"
        style={{
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1.5rem',
        }}
      >
        {/* Заголовок + отображение активного года */}
        <div
          className="traineeship-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderBottom: '1px solid rgba(255,255,255,0.2)',
            paddingBottom: '1.5rem',
            marginBottom: '5rem',
          }}
        >
          <h2 style={{ fontSize: '3rem', fontWeight: 300 }}>Traineeship</h2>
          <div id="active-year-display" style={{ fontSize: '1.5rem', fontWeight: 300 }}>
            {activeYear}
          </div>
        </div>

        <div style={{ textAlign: 'right', marginBottom: '3rem' }}>
          <h4 style={{ fontSize: '1.25rem', fontWeight: 300 }}>Our congratulations</h4>
          <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
            Короткий опис, що за сертифікат та який він класний
          </p>
        </div>

        {/* Graduates Grid */}
        {currentGraduates.length > 0 ? (
          <div
            className="traineeship-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '2rem',
              marginBottom: '6rem',
            }}
          >
            {currentGraduates.map((graduate) => (
              <a
                key={graduate.id}
                href={graduate.certificatePdf}
                className="trainee-card"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'inherit',
                  textDecoration: 'none',
                }}
              >
                <div className="trainee-card-image-wrapper" style={{ position: 'relative' }}>
                  <img
                    src={graduate.image}
                    alt={graduate.name}
                    style={{
                      width: '100%',
                      aspectRatio: '4/3',
                      objectFit: 'cover',
                      marginBottom: '1rem',
                      filter: 'grayscale(100%)',
                      transition: 'filter 0.3s',
                    }}
                  />
                  <div
                    className="pdf-indicator"
                    style={{
                      position: 'absolute',
                      top: '0.75rem',
                      right: '0.75rem',
                      background: '#8b5cf6',
                      color: 'white',
                      padding: '0.25rem 0.5rem',
                      fontSize: '0.75rem',
                      borderRadius: '2px',
                    }}
                  >
                    PDF
                  </div>
                </div>
                <h5 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                  {graduate.name}
                </h5>
                <p style={{ color: '#d1d5db', fontSize: '0.95rem' }}>
                  {graduate.description}
                </p>
              </a>
            ))}
          </div>
        ) : (
          <div
            style={{
              textAlign: 'center',
              color: '#9ca3af',
              padding: '2rem',
              marginBottom: '6rem',
            }}
          >
            No data available for {activeYear}
          </div>
        )}

        {/* Переключатель годов */}
        <div className="year-list" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          {years.map((year) => (
            <div
              key={year}
              className="year-row"
              data-target-year={year}
              onClick={() => handleYearClick(year)}
              style={{
                borderTop: '1px solid rgba(255,255,255,0.2)',
                padding: '1.5rem 0',
                fontSize: '1.5rem',
                fontWeight: 300,
                opacity: activeYear === year ? 1 : 0.4,
                cursor: 'pointer',
                transition: 'opacity 0.3s',
                width: 'fit-content',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = activeYear === year ? '1' : '0.4')}
            >
              {year}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Traineeship;