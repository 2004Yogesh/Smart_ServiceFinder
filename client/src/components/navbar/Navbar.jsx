import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX, HiSearch, HiLogout, HiHome, HiChat, HiCalendar, HiViewGrid, HiChevronDown } from 'react-icons/hi';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import ThemeToggle from '../ui/ThemeToggle';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { user, logout } = useAuth();
  const { theme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const d = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setShowProfileMenu(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = () => setShowProfileMenu(false);
    if (showProfileMenu) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showProfileMenu]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { path: '/', label: 'Home', icon: <HiHome className="w-4 h-4" /> },
    { path: '/search', label: 'Find Workers', icon: <HiSearch className="w-4 h-4" /> },
  ];

  const authLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: <HiViewGrid className="w-4 h-4" /> },
    { path: '/bookings', label: 'Bookings', icon: <HiCalendar className="w-4 h-4" /> },
    { path: '/chat', label: 'Chat', icon: <HiChat className="w-4 h-4" /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? d
            ? 'bg-slate-900/80 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.3)] border-b border-slate-700/40'
            : 'bg-white/80 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.06)] border-b border-slate-200/60'
          : 'bg-transparent'
      }`}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px' }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div style={{
              width: '38px', height: '38px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #06B6D4 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 15px rgba(79, 70, 229, 0.35)',
            }}>
              <span style={{ color: 'white', fontWeight: '800', fontSize: '17px', letterSpacing: '-0.02em' }}>S</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{
                fontSize: '18px', fontWeight: '800', lineHeight: '1.15',
                color: d ? '#ffffff' : '#0f172a',
                letterSpacing: '-0.03em',
              }}>
                ServiceFinder
              </span>
              <span style={{
                fontSize: '9px', fontWeight: '700', letterSpacing: '0.2em',
                color: '#818CF8', textTransform: 'uppercase', lineHeight: '1',
              }}>
                Smart Local
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex" style={{ alignItems: 'center', gap: '4px' }}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  display: 'flex', alignItems: 'center', gap: '7px',
                  padding: '8px 16px', borderRadius: '10px',
                  fontSize: '13.5px', fontWeight: '600',
                  textDecoration: 'none', transition: 'all 0.2s',
                  ...(isActive(link.path) ? {
                    background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
                    color: '#ffffff',
                    boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
                  } : {
                    color: d ? '#94a3b8' : '#64748b',
                    background: 'transparent',
                  }),
                }}
                onMouseEnter={(e) => {
                  if (!isActive(link.path)) {
                    e.currentTarget.style.color = d ? '#e2e8f0' : '#0f172a';
                    e.currentTarget.style.background = d ? 'rgba(51,65,85,0.5)' : 'rgba(241,245,249,0.8)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive(link.path)) {
                    e.currentTarget.style.color = d ? '#94a3b8' : '#64748b';
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
            {user &&
              authLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '7px',
                    padding: '8px 16px', borderRadius: '10px',
                    fontSize: '13.5px', fontWeight: '600',
                    textDecoration: 'none', transition: 'all 0.2s',
                    ...(isActive(link.path) ? {
                      background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
                      color: '#ffffff',
                      boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
                    } : {
                      color: d ? '#94a3b8' : '#64748b',
                      background: 'transparent',
                    }),
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive(link.path)) {
                      e.currentTarget.style.color = d ? '#e2e8f0' : '#0f172a';
                      e.currentTarget.style.background = d ? 'rgba(51,65,85,0.5)' : 'rgba(241,245,249,0.8)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(link.path)) {
                      e.currentTarget.style.color = d ? '#94a3b8' : '#64748b';
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  {link.icon}
                  {link.label}
                </Link>
              ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex" style={{ alignItems: 'center', gap: '10px' }}>
            <ThemeToggle />
            {user ? (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={(e) => { e.stopPropagation(); setShowProfileMenu(!showProfileMenu); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '6px 12px 6px 6px', borderRadius: '12px',
                    border: `1px solid ${d ? 'rgba(51,65,85,0.6)' : 'rgba(226,232,240,0.8)'}`,
                    background: d ? 'rgba(30,41,59,0.6)' : 'rgba(248,250,252,0.8)',
                    cursor: 'pointer', transition: 'all 0.2s',
                  }}
                >
                  <div style={{
                    width: '30px', height: '30px', borderRadius: '9px',
                    background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <span style={{ color: 'white', fontSize: '12px', fontWeight: '700' }}>
                      {user.name?.[0]?.toUpperCase()}
                    </span>
                  </div>
                  <span style={{
                    fontSize: '13px', fontWeight: '600',
                    color: d ? '#e2e8f0' : '#334155',
                    maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>
                    {user.name}
                  </span>
                  <HiChevronDown style={{
                    width: '14px', height: '14px',
                    color: d ? '#64748b' : '#94a3b8',
                    transition: 'transform 0.2s',
                    transform: showProfileMenu ? 'rotate(180deg)' : 'rotate(0deg)',
                  }} />
                </button>

                <AnimatePresence>
                  {showProfileMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      style={{
                        position: 'absolute', top: '100%', right: '0', marginTop: '8px',
                        width: '200px', borderRadius: '14px', overflow: 'hidden',
                        background: d ? '#1e293b' : '#ffffff',
                        border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.8)'}`,
                        boxShadow: d ? '0 20px 50px rgba(0,0,0,0.5)' : '0 20px 50px rgba(0,0,0,0.12)',
                      }}
                    >
                      <div style={{
                        padding: '12px 16px',
                        borderBottom: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.8)'}`,
                      }}>
                        <div style={{ fontSize: '13px', fontWeight: '600', color: d ? '#e2e8f0' : '#0f172a' }}>
                          {user.name}
                        </div>
                        <div style={{ fontSize: '11px', color: d ? '#64748b' : '#94a3b8', marginTop: '2px', textTransform: 'capitalize' }}>
                          {user.role}
                        </div>
                      </div>
                      <div style={{ padding: '6px' }}>
                        <button
                          onClick={handleLogout}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '8px',
                            width: '100%', padding: '9px 12px', borderRadius: '10px',
                            fontSize: '13px', fontWeight: '600',
                            color: '#ef4444', background: 'transparent',
                            border: 'none', cursor: 'pointer', transition: 'all 0.15s',
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239,68,68,0.08)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                        >
                          <HiLogout style={{ width: '16px', height: '16px' }} />
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Link
                  to="/login"
                  style={{
                    padding: '8px 18px', borderRadius: '10px',
                    fontSize: '13.5px', fontWeight: '600',
                    color: d ? '#94a3b8' : '#64748b',
                    textDecoration: 'none', transition: 'all 0.2s',
                  }}
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  style={{
                    padding: '8px 20px', borderRadius: '10px',
                    fontSize: '13.5px', fontWeight: '700',
                    color: '#ffffff', textDecoration: 'none',
                    background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
                    boxShadow: '0 4px 14px rgba(79, 70, 229, 0.35)',
                    transition: 'all 0.2s',
                  }}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden" style={{ alignItems: 'center', gap: '8px' }}>
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{
                padding: '8px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                background: d ? 'rgba(51,65,85,0.5)' : 'rgba(241,245,249,0.8)',
                color: d ? '#e2e8f0' : '#334155',
              }}
            >
              {isOpen ? <HiX style={{ width: '22px', height: '22px' }} /> : <HiMenu style={{ width: '22px', height: '22px' }} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              borderTop: `1px solid ${d ? 'rgba(51,65,85,0.4)' : 'rgba(226,232,240,0.6)'}`,
              background: d ? 'rgba(15,23,42,0.98)' : 'rgba(255,255,255,0.98)',
              backdropFilter: 'blur(24px)',
            }}
            className="lg:hidden"
          >
            <div style={{ padding: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {[...navLinks, ...(user ? authLinks : [])].map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '12px',
                      padding: '12px 16px', borderRadius: '12px',
                      fontSize: '14px', fontWeight: '600',
                      textDecoration: 'none',
                      ...(isActive(link.path) ? {
                        background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
                        color: '#ffffff',
                      } : {
                        color: d ? '#94a3b8' : '#64748b',
                      }),
                    }}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}
              </div>
              <div style={{
                marginTop: '12px', paddingTop: '12px',
                borderTop: `1px solid ${d ? 'rgba(51,65,85,0.4)' : 'rgba(226,232,240,0.6)'}`,
              }}>
                {user ? (
                  <button
                    onClick={handleLogout}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '12px',
                      width: '100%', padding: '12px 16px', borderRadius: '12px',
                      fontSize: '14px', fontWeight: '600',
                      color: '#ef4444', background: 'transparent',
                      border: 'none', cursor: 'pointer',
                    }}
                  >
                    <HiLogout style={{ width: '18px', height: '18px' }} />
                    Sign Out
                  </button>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <Link to="/login" style={{
                      padding: '12px 16px', borderRadius: '12px',
                      fontSize: '14px', fontWeight: '600', textAlign: 'center',
                      textDecoration: 'none',
                      background: d ? 'rgba(51,65,85,0.5)' : '#f1f5f9',
                      color: d ? '#e2e8f0' : '#334155',
                    }}>
                      Log In
                    </Link>
                    <Link to="/signup" style={{
                      padding: '12px 16px', borderRadius: '12px',
                      fontSize: '14px', fontWeight: '700', textAlign: 'center',
                      textDecoration: 'none',
                      background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
                      color: '#ffffff',
                    }}>
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
