import React from 'react';

function Header() {
  return (
    <header className="site-header" style={{
      backgroundColor: '#fff',
      borderBottom: '1px solid #e5e7eb',
      padding: '1rem 0',
    }}>
      <div className="container" style={{
        width: '100%',
        maxWidth: '750px',
        margin: '0 auto',
        padding: '0 1.5rem',
      }}>
        <div className="header-inner" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div className="site-branding">
            <a href="/" className="site-logo" style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              textDecoration: 'none',
              color: '#000',
            }}>
              <img src="/assets/images/logo.png" alt="Logo" height="30px" />
            </a>
          </div>

          <nav id="site-navigation" className="main-navigation">
            <ul style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              gap: '2rem',
            }}>
              <li><a href="#hero" style={{ textDecoration: 'none', color: '#374151' }}>Home</a></li>
              <li><a href="#about" style={{ textDecoration: 'none', color: '#374151' }}>About Us</a></li>
              <li><a href="#traineeship" style={{ textDecoration: 'none', color: '#374151' }}>Traineeship</a></li>
              <li><a href="#contact" style={{ textDecoration: 'none', color: '#374151' }}>Contacts</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
