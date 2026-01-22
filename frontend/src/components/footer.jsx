import React from 'react';

const Footer = () => {
  const footerStyle = {
    backgroundImage: "url('https://one8commune.co.in/wp-content/uploads/2024/03/Virat-kohli-bg.png')",
    color: 'white',
    padding: '30px',
    fontFamily: 'Georgia, serif',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  };

  const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '40px',
    justifyContent: 'space-between'
  };

  const linkStyle = {
    color: '#f8f4e3',
    textDecoration: 'none'
  };

  return (
    <footer style={footerStyle}>
      <p style={{ fontSize: '18px', marginBottom: '20px' }}>
        Enjoy welcoming atmosphere & moments of delight
      </p>

      <div style={containerStyle}>
        <div>
          <h3 style={{ marginBottom: '10px' }}>Address</h3>
          <p>FOURLEAF CAFE & RESTAURANTS PRIVATE LIMITED</p>
          <p>GST: 27AAECF8881H1Z6</p>
          <p>
            Ground floor, Gauri Kunj,<br />
            Kalakar Kishorkumar Ganguli Marg,<br />
            Juhu Tara Road, Mumbai City,<br />
            Maharashtra, 400049
          </p>
        </div>

        <div>
          <h3 style={{ marginBottom: '10px' }}>Contact</h3>
          <p>
            Email: <a href="mailto:contact@one8commune.co.in" style={linkStyle}>
              contact@one8commune.co.in
            </a>
          </p>
          <p>
            WhatsApp: <a href="https://wa.me/918108451818" style={linkStyle}>
              +91 81084 51818
            </a>
          </p>
          <div style={{ display: 'inline-block', textAlign: 'left', marginTop: '20px' }}>
            <h4 style={{ marginBottom: '8px' }}>OPEN HOURS 🕑</h4>
            <p>
              Mon–Fri: 9 AM - 7 PM<br />
              Saturday: 9 AM - 5 PM<br />
              Sunday: Closed
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;