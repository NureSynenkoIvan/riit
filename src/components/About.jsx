import React from 'react';

function About() {
  return (
    <section className="about-section" id="about" style={{
      backgroundColor: '#f5f5f0', 
      padding: '8rem 0',
      textAlign: 'center',
    }}>
      <div className="container" style={{
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1.5rem',
      }}>
        <h2 className="section-title" style={{
          fontSize: '2.5rem',
          fontWeight: '700',
          marginBottom: '4rem',
          textAlign: 'center',
        }}>
          About Us
        </h2>

        {/* Основное содержимое */}
        <div className="about-content" style={{
          maxWidth: '800px',
          margin: '0 auto',
          textAlign: 'left',
          color: '#374151',
          fontSize: '1.25rem',
          fontWeight: '300',
          lineHeight: '1.6',
        }}>
          <p style={{ marginBottom: '2rem' }}>
            We turn technology into measurable business value. We specialize in the development and maintenance of enterprise IT systems — a task that requires daily precision, expertise, and strategic thinking.
          </p>
          <p style={{ marginBottom: '2rem' }}>
            Our team takes full responsibility for ensuring the stable, efficient operation of your IT infrastructure and software ecosystem. We offer officially registered services at competitive and transparent rates.
          </p>

          {/* Подзаголовок фокуса */}
          <h3 className="about-focus-title" style={{
            fontWeight: '600',
            marginBottom: '1.5rem',
            fontSize: '1.5rem',
            marginTop: '2rem',
          }}>
            Our Focus:
          </h3>

          {/* Список */}
          <ul className="about-list" style={{
            listStyle: 'disc',
            paddingLeft: '1.5rem',
            marginBottom: '2rem',
          }}>
            <li style={{ marginBottom: '0.75rem' }}>
              Full-cycle support for large, mid-size, and small-scale IT projects
            </li>
            <li style={{ marginBottom: '0.75rem' }}>
              Web platform development and promotion
            </li>
            <li style={{ marginBottom: '0.75rem' }}>
              Educational programs and technical training
            </li>
            <li style={{ marginBottom: '0.75rem' }}>
              IT outstaffing and dedicated expert teams
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;