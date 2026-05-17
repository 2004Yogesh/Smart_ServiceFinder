import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiUser, HiMail, HiLockClosed, HiPhone, HiEye, HiEyeOff } from 'react-icons/hi';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import toast from 'react-hot-toast';

const Signup = () => {
  const [searchParams] = useSearchParams();
  const [role, setRole] = useState(searchParams.get('role') || 'user');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '', services: [], experience: 0 });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const d = theme === 'dark';

  const serviceOptions = [
    { value: 'electrician', label: 'Electrician' }, { value: 'plumber', label: 'Plumber' },
    { value: 'ac-repair', label: 'AC Repair' }, { value: 'carpenter', label: 'Carpenter' },
    { value: 'painter', label: 'Painter' }, { value: 'cleaner', label: 'Cleaner' },
    { value: 'mechanic', label: 'Mechanic' }, { value: 'pest-control', label: 'Pest Control' },
  ];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const toggleService = (s) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(s) ? prev.services.filter((x) => x !== s) : [...prev.services, s],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password.length < 6) { toast.error('Password must be 6+ characters'); return; }
    setLoading(true);
    try {
      await register({ ...formData, role });
      toast.success('Account created!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const inputWrapStyle = {
    display: 'flex', alignItems: 'center', gap: '12px',
    padding: '11px 16px', borderRadius: '14px',
    border: `2px solid ${d ? 'rgba(51,65,85,0.5)' : '#e2e8f0'}`,
    background: d ? 'rgba(51,65,85,0.3)' : '#ffffff',
    transition: 'border-color 0.2s',
  };

  const inputStyle = {
    flex: 1, border: 'none', outline: 'none', background: 'transparent',
    fontSize: '14px', fontWeight: '500', color: d ? '#ffffff' : '#0f172a',
    fontFamily: 'Inter, system-ui, sans-serif',
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', maxWidth: '460px', padding: '0 16px' }}>
      <div style={{
        borderRadius: '20px', overflow: 'hidden',
        background: d ? 'rgba(15,23,42,0.95)' : '#ffffff',
        border: `1px solid ${d ? 'rgba(51,65,85,0.4)' : 'rgba(226,232,240,0.6)'}`,
        boxShadow: d ? '0 24px 60px rgba(0,0,0,0.5)' : '0 24px 60px rgba(0,0,0,0.1)',
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #4F46E5, #7C3AED, #06B6D4)',
          padding: '28px', textAlign: 'center',
        }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '12px', textDecoration: 'none' }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '9px',
              background: 'rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ color: '#ffffff', fontWeight: '800', fontSize: '14px' }}>S</span>
            </div>
            <span style={{ color: '#ffffff', fontWeight: '800', fontSize: '17px' }}>ServiceFinder</span>
          </Link>
          <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#ffffff', letterSpacing: '-0.02em' }}>Create Account</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginTop: '4px', fontWeight: '500' }}>Join our growing community</p>
        </div>

        <div style={{ padding: '24px' }}>
          {/* Role Tabs */}
          <div style={{
            display: 'flex', borderRadius: '12px', padding: '4px', marginBottom: '24px',
            background: d ? 'rgba(51,65,85,0.4)' : '#f1f5f9',
          }}>
            {['user', 'worker'].map((r) => (
              <button key={r} onClick={() => setRole(r)} style={{
                flex: 1, padding: '10px', borderRadius: '10px', border: 'none',
                fontSize: '13px', fontWeight: '700', cursor: 'pointer',
                transition: 'all 0.2s', fontFamily: 'Inter, system-ui, sans-serif',
                ...(role === r ? {
                  background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
                  color: '#ffffff', boxShadow: '0 4px 12px rgba(79,70,229,0.3)',
                } : {
                  background: 'transparent', color: d ? '#64748b' : '#94a3b8',
                }),
              }}>
                {r === 'user' ? 'Customer' : 'Professional'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={inputWrapStyle}>
              <HiUser style={{ width: '18px', height: '18px', color: '#818CF8', flexShrink: 0 }} />
              <input name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" required style={inputStyle} />
            </div>
            <div style={inputWrapStyle}>
              <HiMail style={{ width: '18px', height: '18px', color: '#818CF8', flexShrink: 0 }} />
              <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" required style={inputStyle} />
            </div>
            <div style={inputWrapStyle}>
              <HiPhone style={{ width: '18px', height: '18px', color: '#818CF8', flexShrink: 0 }} />
              <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" required style={inputStyle} />
            </div>
            <div style={inputWrapStyle}>
              <HiLockClosed style={{ width: '18px', height: '18px', color: '#818CF8', flexShrink: 0 }} />
              <input name="password" type={showPassword ? 'text' : 'password'} value={formData.password} onChange={handleChange} placeholder="Password (6+ chars)" required style={inputStyle} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: '2px' }}>
                {showPassword ? <HiEyeOff style={{ width: '18px', height: '18px' }} /> : <HiEye style={{ width: '18px', height: '18px' }} />}
              </button>
            </div>

            {role === 'worker' && (
              <>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', marginBottom: '8px', color: d ? '#cbd5e1' : '#334155' }}>Services</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {serviceOptions.map((s) => (
                      <button key={s.value} type="button" onClick={() => toggleService(s.value)} style={{
                        padding: '7px 14px', borderRadius: '10px', border: 'none',
                        fontSize: '12px', fontWeight: '700', cursor: 'pointer',
                        transition: 'all 0.2s', fontFamily: 'Inter, system-ui, sans-serif',
                        ...(formData.services.includes(s.value) ? {
                          background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
                          color: '#ffffff',
                        } : {
                          background: d ? 'rgba(51,65,85,0.5)' : '#f1f5f9',
                          color: d ? '#94a3b8' : '#64748b',
                          border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : '#e2e8f0'}`,
                        }),
                      }}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={inputWrapStyle}>
                  <input name="experience" type="number" value={formData.experience} onChange={handleChange} placeholder="Years of Experience" min="0" style={inputStyle} />
                </div>
              </>
            )}

            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '14px', borderRadius: '14px', border: 'none',
              fontSize: '14px', fontWeight: '800', color: '#ffffff', cursor: 'pointer',
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              boxShadow: '0 6px 20px rgba(79,70,229,0.3)',
              opacity: loading ? 0.6 : 1, transition: 'all 0.2s',
              fontFamily: 'Inter, system-ui, sans-serif',
            }}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '14px', marginTop: '24px', color: d ? '#64748b' : '#94a3b8' }}>
            Already have an account? <Link to="/login" style={{ color: '#6366F1', fontWeight: '800', textDecoration: 'none' }}>Sign In</Link>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Signup;
