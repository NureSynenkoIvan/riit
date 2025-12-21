import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';

function Contact() {
  const form = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_gp0sp28',     
        'template_ers39bb',    
        form.current,
        'xqqQLxg8Q4lMw8_OO'
      )
      .then(
        (result) => {
          console.log('SUCCESS!', result.text);
          alert('Дякую за повідомлення! Ми зв\'яжемося з вами найближчим часом.');
          form.current.reset();
        },
        (error) => {
          console.log('FAILED...', error.text);
          alert('Вибачте, сталася помилка. Спробуйте ще раз або напишіть нам безпосередньо на riit.kharkiv.ua@gmail.com');
        }
      );
  };

  return (
    <section
      id="contact"
      className="contact-section"
      style={{
        padding: '8rem 0',
        backgroundColor: '#f5f5f0',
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
        <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
          <img
            src="/assets/images/logo.png"
            alt="RIIT"
            style={{
              height: '48px',
              marginBottom: '2rem',
              filter: 'invert(1)',
            }}
          />
          <h2 style={{ fontSize: '1.25rem', fontWeight: 400 }}>Contact Us</h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6rem',
            marginBottom: '8rem',
          }}
        >
          <div className="contact-form-wrapper">
            <form ref={form} onSubmit={handleSubmit} style={{ display: 'grid', gap: '2rem' }}>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Name
                </label>
                <input
                  type="text"
                  name="from_name" 
                  placeholder="Name"
                  required
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '1px solid transparent',
                    background: 'white',
                    fontFamily: 'inherit',
                    fontSize: '1rem',
                  }}
                />
              </div>

              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Email*
                </label>
                <input
                  type="email"
                  name="from_email"  
                  placeholder="Email"
                  required
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '1px solid transparent',
                    background: 'white',
                    fontFamily: 'inherit',
                    fontSize: '1rem',
                  }}
                />
              </div>

              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Message
                </label>
                <textarea
                  name="message" 
                  rows="6"
                  placeholder="Message"
                  required
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '1px solid transparent',
                    background: 'white',
                    fontFamily: 'inherit',
                    fontSize: '1rem',
                    resize: 'vertical',
                  }}
                ></textarea>
              </div>

              <button
                type="submit"
                style={{
                  padding: '1rem 2rem',
                  background: '#000',
                  color: 'white',
                  border: 'none',
                  borderRadius: '2px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '1rem',
                  justifySelf: 'start',
                  transition: 'background 0.3s',
                }}
                onMouseEnter={(e) => e.target.style.background = '#333'}
                onMouseLeave={(e) => e.target.style.background = '#000'}
              >
                Send Message
              </button>
            </form>
          </div>

          <div
            className="contact-info"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '3rem',
              alignContent: 'start',
              paddingTop: '2rem',
            }}
          >
            <div className="contact-info-block">
              <div style={{ fontSize: '0.75rem', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6b7280' }}>
                Email Address
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 500 }}>
                <a href="mailto:riit.kharkiv.ua@gmail.com" style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid black', paddingBottom: '2px' }}>
                  riit.kharkiv.ua@gmail.com
                </a>
              </div>
            </div>

            <div></div>

            <div className="contact-info-block">
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.75rem', color: '#6b7280', letterSpacing: '0.1em' }}>
                IT-DEPARTMENT
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 500 }}>
                +38 (067) 849-97-16
              </div>
            </div>

            <div className="contact-info-block">
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.75rem', color: '#6b7280', letterSpacing: '0.1em' }}>
                CEO
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 500 }}>
                +38 (095) 213-01-87
                <br />
                <span style={{ marginTop: '0.25rem', display: 'inline-block' }}>
                  +4915125380183
                </span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ fontSize: '0.75rem', textAlign: 'center', color: '#6b7280' }}>
          © 2025 RIIT
        </div>
      </div>
    </section>
  );
}

export default Contact;