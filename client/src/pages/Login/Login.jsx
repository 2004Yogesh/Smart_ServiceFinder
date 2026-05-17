import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiMail, HiLockClosed, HiEye, HiEyeOff, HiArrowRight } from 'react-icons/hi';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const d = theme === 'dark';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password, role);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const inputWrapStyle = {
    display: 'flex', alignItems: 'center', gap: '12px',
    padding: '12px 16px', borderRadius: '14px',
    border: `2px solid ${d ? 'rgba(51,65,85,0.5)' : '#e2e8f0'}`,
    background: d ? 'rgba(51,65,85,0.3)' : '#ffffff',
    transition: 'border-color 0.2s',
  };

  const inputStyle = {
    flex: 1, border: 'none', outline: 'none', background: 'transparent',
    fontSize: '14px', fontWeight: '500',
    color: d ? '#ffffff' : '#0f172a',
    fontFamily: 'Inter, system-ui, sans-serif',
  };

  return (
    <div style={{ width: '100%', maxWidth: '440px', padding: '0 16px' }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED, #06B6D4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(79,70,229,0.3)',
            }}>
              <span style={{ color: '#ffffff', fontWeight: '800', fontSize: '18px' }}>S</span>
            </div>
            <span style={{ fontSize: '20px', fontWeight: '800', color: d ? '#ffffff' : '#0f172a', letterSpacing: '-0.02em' }}>ServiceFinder</span>
          </Link>
        </div>

        <div style={{
          borderRadius: '20px', overflow: 'hidden',
          background: d ? 'rgba(30,41,59,0.9)' : '#ffffff',
          border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.6)'}`,
          boxShadow: d ? '0 24px 60px rgba(0,0,0,0.4)' : '0 24px 60px rgba(0,0,0,0.08)',
        }}>
          {/* Header */}
          <div style={{ padding: '32px 32px 24px' }}>
            <h1 style={{ fontSize: '24px', fontWeight: '800', color: d ? '#ffffff' : '#0f172a', letterSpacing: '-0.02em' }}>Welcome back</h1>
            <p style={{ fontSize: '14px', marginTop: '4px', color: d ? '#64748b' : '#94a3b8' }}>Sign in to continue to your account</p>
          </div>

          <div style={{ padding: '0 32px 32px' }}>
            {/* Role Tabs */}
            <div style={{
              display: 'flex', borderRadius: '12px', padding: '4px', marginBottom: '28px',
              background: d ? 'rgba(51,65,85,0.4)' : '#f1f5f9',
            }}>
              {['user', 'worker'].map((r) => (
                <button key={r} onClick={() => setRole(r)} style={{
                  flex: 1, padding: '10px', borderRadius: '10px', border: 'none',
                  fontSize: '13px', fontWeight: '700', cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  ...(role === r ? {
                    background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
                    color: '#ffffff', boxShadow: '0 4px 12px rgba(79,70,229,0.3)',
                  } : {
                    background: 'transparent',
                    color: d ? '#64748b' : '#94a3b8',
                  }),
                }}>
                  {r === 'user' ? '👤 Customer' : '🔧 Professional'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', marginBottom: '8px', color: d ? '#cbd5e1' : '#334155' }}>
                  Email address
                </label>
                <div style={inputWrapStyle}>
                  <HiMail style={{ width: '20px', height: '20px', color: '#818CF8', flexShrink: 0 }} />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com" required style={inputStyle} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', marginBottom: '8px', color: d ? '#cbd5e1' : '#334155' }}>
                  Password
                </label>
                <div style={inputWrapStyle}>
                  <HiLockClosed style={{ width: '20px', height: '20px', color: '#818CF8', flexShrink: 0 }} />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••" required style={inputStyle} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} style={{
                    background: 'none', border: 'none', cursor: 'pointer', padding: '2px',
                    color: d ? '#64748b' : '#94a3b8',
                  }}>
                    {showPassword ? <HiEyeOff style={{ width: '20px', height: '20px' }} /> : <HiEye style={{ width: '20px', height: '20px' }} />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-glow" style={{
                width: '100%', padding: '14px', borderRadius: '14px', border: 'none',
                fontSize: '14px', fontWeight: '800', color: '#ffffff', cursor: 'pointer',
                background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                boxShadow: '0 6px 20px rgba(79,70,229,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                opacity: loading ? 0.6 : 1, transition: 'all 0.2s',
                fontFamily: 'Inter, system-ui, sans-serif',
              }}>
                {loading ? (
                  <div style={{ width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid #ffffff', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }} />
                ) : (
                  <>Sign In <HiArrowRight style={{ width: '16px', height: '16px' }} /></>
                )}
              </button>
            </form>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '24px 0', color: d ? '#334155' : '#e2e8f0' }}>
              <div style={{ flex: 1, height: '1px', background: 'currentColor' }} />
              <span style={{ fontSize: '11px', fontWeight: '600' }}>OR</span>
              <div style={{ flex: 1, height: '1px', background: 'currentColor' }} />
            </div>

            <p style={{ textAlign: 'center', fontSize: '14px', color: d ? '#64748b' : '#94a3b8' }}>
              Don't have an account?{' '}
              <Link to="/signup" style={{ color: '#6366F1', fontWeight: '800', textDecoration: 'none' }}>Create one</Link>
            </p>
          </div>
        </div>
      </motion.div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Login;
