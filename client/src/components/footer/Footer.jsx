import { Link } from 'react-router-dom';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { useTheme } from '../../hooks/useTheme';

const Footer = () => {
  const { theme } = useTheme();
  const d = theme === 'dark';

  const services = [
    { label: 'Electricians', path: '/search?category=electrician' },
    { label: 'Plumbers', path: '/search?category=plumber' },
    { label: 'AC Repair', path: '/search?category=ac-repair' },
    { label: 'Carpenters', path: '/search?category=carpenter' },
    { label: 'Painters', path: '/search?category=painter' },
    { label: 'Cleaners', path: '/search?category=cleaner' },
  ];

  const company = [
    { label: 'About Us', path: '#' }, { label: 'How It Works', path: '/#how-it-works' },
    { label: 'Careers', path: '#' }, { label: 'Press', path: '#' }, { label: 'Blog', path: '#' },
  ];

  const support = [
    { label: 'Help Center', path: '#' }, { label: 'Safety', path: '#' },
    { label: 'Terms of Service', path: '#' }, { label: 'Privacy Policy', path: '#' }, { label: 'Contact Us', path: '#' },
  ];

  const linkStyle = {
    fontSize: '13.5px', color: '#94a3b8', textDecoration: 'none',
    transition: 'color 0.2s', lineHeight: '1.5',
  };

  return (
    <footer style={{
      background: d ? '#060C1A' : '#0f172a',
      borderTop: d ? '1px solid rgba(51,65,85,0.3)' : 'none',
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        {/* Main Footer */}
        <div style={{
          padding: '60px 0', display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '11px',
                background: 'linear-gradient(135deg, #4F46E5, #7C3AED, #06B6D4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(79,70,229,0.25)',
              }}>
                <span style={{ color: '#ffffff', fontWeight: '800', fontSize: '16px' }}>S</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: '#ffffff', fontWeight: '800', fontSize: '17px', lineHeight: '1.15', letterSpacing: '-0.02em' }}>ServiceFinder</span>
                <span style={{ fontSize: '9px', fontWeight: '700', letterSpacing: '0.2em', color: '#818CF8', textTransform: 'uppercase' }}>Smart Local</span>
              </div>
            </div>
            <p style={{ fontSize: '13.5px', color: '#64748b', lineHeight: '1.7', marginBottom: '24px', maxWidth: '280px' }}>
              Find trusted local service professionals near you. From electricians to cleaners, we connect you with verified experts.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href="mailto:support@servicefinder.com" style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: '10px' }}>
                <HiMail style={{ width: '16px', height: '16px', color: '#6366F1' }} /> support@servicefinder.com
              </a>
              <a href="tel:+919876543210" style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: '10px' }}>
                <HiPhone style={{ width: '16px', height: '16px', color: '#6366F1' }} /> +91 98765 43210
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', color: '#94a3b8' }}>
                <HiLocationMarker style={{ width: '16px', height: '16px', color: '#6366F1' }} /> New Delhi, India
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 style={{ color: '#ffffff', fontWeight: '800', fontSize: '13px', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '20px' }}>Services</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {services.map((l) => (
                <li key={l.label}>
                  <Link to={l.path} style={linkStyle}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 style={{ color: '#ffffff', fontWeight: '800', fontSize: '13px', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '20px' }}>Company</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {company.map((l) => (
                <li key={l.label}>
                  <Link to={l.path} style={linkStyle}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 style={{ color: '#ffffff', fontWeight: '800', fontSize: '13px', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '20px' }}>Support</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {support.map((l) => (
                <li key={l.label}>
                  <Link to={l.path} style={linkStyle}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          padding: '24px 0',
          borderTop: '1px solid rgba(51,65,85,0.3)',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px',
        }}>
          <p style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>
            © {new Date().getFullYear()} ServiceFinder. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((s) => (
              <a key={s} href="#" aria-label={s} style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: 'rgba(51,65,85,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#94a3b8', textDecoration: 'none', fontSize: '11px', fontWeight: '700',
                transition: 'all 0.2s',
              }}>
                {s[0]}
              </a>
            ))}
          </div>
          <p style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>
            Made with <span style={{ color: '#EF4444' }}>❤</span> in India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
