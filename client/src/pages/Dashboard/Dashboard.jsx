import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiCalendar, HiStar, HiChat, HiHeart, HiCheckCircle, HiClock, HiTrendingUp, HiUser, HiSearch, HiArrowRight } from 'react-icons/hi';
import { useTheme } from '../../hooks/useTheme';
import { useAuth } from '../../hooks/useAuth';
import { getBookings } from '../../services/dataService';

const Dashboard = () => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0, active: 0 });
  const d = theme === 'dark';
  const isWorker = user?.role === 'worker';

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await getBookings({});
        const all = res.data.bookings || [];
        setBookings(all.slice(0, 5));
        setStats({
          total: all.length,
          pending: all.filter((b) => b.status === 'pending').length,
          completed: all.filter((b) => b.status === 'completed').length,
          active: all.filter((b) => ['accepted', 'in-progress'].includes(b.status)).length,
        });
      } catch (e) {}
    };
    loadData();
  }, []);

  const statCards = [
    { label: isWorker ? 'Total Bookings' : 'My Bookings', value: stats.total, icon: HiCalendar, grad: 'linear-gradient(135deg, #6366F1, #7C3AED)', shadow: 'rgba(99,102,241,0.25)' },
    { label: 'Pending', value: stats.pending, icon: HiClock, grad: 'linear-gradient(135deg, #F59E0B, #EA580C)', shadow: 'rgba(245,158,11,0.25)' },
    { label: 'Completed', value: stats.completed, icon: HiCheckCircle, grad: 'linear-gradient(135deg, #10B981, #0D9488)', shadow: 'rgba(16,185,129,0.25)' },
    { label: 'Active', value: stats.active, icon: HiTrendingUp, grad: 'linear-gradient(135deg, #06B6D4, #2563EB)', shadow: 'rgba(6,182,212,0.25)' },
  ];

  const quickLinks = isWorker
    ? [
        { label: 'Manage Bookings', path: '/bookings', icon: HiCalendar, desc: 'View and manage incoming requests', grad: 'linear-gradient(135deg, #6366F1, #7C3AED)' },
        { label: 'Messages', path: '/chat', icon: HiChat, desc: 'Chat with your customers', grad: 'linear-gradient(135deg, #10B981, #0D9488)' },
        { label: 'My Profile', path: `/workers/${user?.id || user?._id}`, icon: HiUser, desc: 'Update your professional profile', grad: 'linear-gradient(135deg, #F59E0B, #EA580C)' },
      ]
    : [
        { label: 'Find Workers', path: '/search', icon: HiSearch, desc: 'Search nearby professionals', grad: 'linear-gradient(135deg, #6366F1, #7C3AED)' },
        { label: 'My Bookings', path: '/bookings', icon: HiCalendar, desc: 'View your booking history', grad: 'linear-gradient(135deg, #10B981, #0D9488)' },
        { label: 'Messages', path: '/chat', icon: HiChat, desc: 'Chat with service providers', grad: 'linear-gradient(135deg, #F59E0B, #EA580C)' },
        { label: 'Favorites', path: '/search', icon: HiHeart, desc: 'Your saved professionals', grad: 'linear-gradient(135deg, #F43F5E, #EC4899)' },
      ];

  const statusBadge = {
    pending: { bg: d ? 'rgba(245,158,11,0.12)' : '#FFFBEB', color: d ? '#FBBF24' : '#D97706', dot: '#F59E0B' },
    accepted: { bg: d ? 'rgba(59,130,246,0.12)' : '#EFF6FF', color: d ? '#60A5FA' : '#2563EB', dot: '#3B82F6' },
    'in-progress': { bg: d ? 'rgba(99,102,241,0.12)' : '#EEF2FF', color: d ? '#818CF8' : '#4F46E5', dot: '#6366F1' },
    completed: { bg: d ? 'rgba(16,185,129,0.12)' : '#ECFDF5', color: d ? '#34D399' : '#059669', dot: '#10B981' },
    cancelled: { bg: d ? 'rgba(239,68,68,0.12)' : '#FEF2F2', color: d ? '#F87171' : '#DC2626', dot: '#EF4444' },
  };

  const container = { maxWidth: '1280px', margin: '0 auto', padding: '0 24px' };

  return (
    <div style={{ minHeight: '100vh', background: d ? '#0B1120' : '#F8FAFC' }}>
      <div style={{ ...container, paddingTop: '36px', paddingBottom: '48px' }}>
        {/* Welcome Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '36px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <h1 style={{
                fontSize: 'clamp(1.5rem, 3vw, 1.85rem)', fontWeight: '800',
                letterSpacing: '-0.03em', color: d ? '#ffffff' : '#0f172a',
              }}>
                Welcome back, <span className="text-gradient">{user?.name}</span> 👋
              </h1>
              <p style={{ marginTop: '4px', fontSize: '14px', color: d ? '#64748b' : '#94a3b8' }}>
                {isWorker ? 'Manage your bookings and grow your business' : "Here's what's happening with your bookings"}
              </p>
            </div>
            <Link to={isWorker ? '/bookings' : '/search'} className="btn-glow" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '10px 22px', borderRadius: '12px',
              fontSize: '13px', fontWeight: '700', color: '#ffffff', textDecoration: 'none',
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              boxShadow: '0 4px 14px rgba(79,70,229,0.25)',
            }}>
              {isWorker ? 'View Bookings' : 'Find Workers'}
              <HiArrowRight style={{ width: '16px', height: '16px' }} />
            </Link>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '36px' }}>
          {statCards.map((stat, idx) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.08 }}
              style={{
                position: 'relative', overflow: 'hidden', borderRadius: '20px', padding: '24px',
                background: d ? 'rgba(30,41,59,0.8)' : '#ffffff',
                border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.6)'}`,
                boxShadow: d ? 'none' : '0 1px 3px rgba(0,0,0,0.04)',
              }}>
              <div style={{
                position: 'absolute', top: '-10px', right: '-10px', width: '80px', height: '80px',
                background: stat.grad, opacity: 0.06, borderRadius: '0 0 0 40px',
              }} />
              <div style={{
                width: '44px', height: '44px', borderRadius: '13px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: stat.grad, boxShadow: `0 6px 16px ${stat.shadow}`, marginBottom: '16px',
              }}>
                <stat.icon style={{ width: '22px', height: '22px', color: '#ffffff' }} />
              </div>
              <div style={{ fontSize: '32px', fontWeight: '900', letterSpacing: '-0.03em', color: d ? '#ffffff' : '#0f172a' }}>{stat.value}</div>
              <div style={{ fontSize: '12px', fontWeight: '700', marginTop: '4px', letterSpacing: '0.04em', color: d ? '#64748b' : '#94a3b8' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: '24px' }}>
          {/* Recent Bookings */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            style={{
              gridColumn: 'span 2 / span 2', borderRadius: '20px', padding: '24px',
              background: d ? 'rgba(30,41,59,0.8)' : '#ffffff',
              border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.6)'}`,
              boxShadow: d ? 'none' : '0 1px 3px rgba(0,0,0,0.04)',
            }}
            className="lg:col-span-2"
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '800', color: d ? '#ffffff' : '#0f172a' }}>Recent Bookings</h2>
              <Link to="/bookings" style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                fontSize: '12px', fontWeight: '700', color: '#6366F1', textDecoration: 'none',
              }}>
                View All <HiArrowRight style={{ width: '14px', height: '14px' }} />
              </Link>
            </div>
            {bookings.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '48px 16px' }}>
                <div style={{
                  width: '64px', height: '64px', borderRadius: '18px', margin: '0 auto 16px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: d ? 'rgba(51,65,85,0.5)' : '#f1f5f9',
                }}>
                  <HiCalendar style={{ width: '32px', height: '32px', color: d ? '#475569' : '#cbd5e1' }} />
                </div>
                <p style={{ fontSize: '14px', fontWeight: '600', color: d ? '#64748b' : '#94a3b8' }}>No bookings yet</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {bookings.map((booking, idx) => {
                  const badge = statusBadge[booking.status] || statusBadge.pending;
                  return (
                    <motion.div key={booking._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + idx * 0.08 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '14px', padding: '14px', borderRadius: '14px',
                        background: d ? 'rgba(51,65,85,0.25)' : 'rgba(248,250,252,0.8)',
                        transition: 'background 0.2s',
                      }}>
                      <div style={{
                        width: '44px', height: '44px', borderRadius: '13px', flexShrink: 0,
                        background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#ffffff', fontSize: '14px', fontWeight: '700',
                        boxShadow: '0 4px 10px rgba(79,70,229,0.2)',
                      }}>
                        {isWorker ? booking.user?.name?.[0] : booking.worker?.name?.[0]}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: d ? '#ffffff' : '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {isWorker ? booking.user?.name : booking.worker?.name}
                        </div>
                        <div style={{ fontSize: '12px', color: d ? '#64748b' : '#94a3b8', textTransform: 'capitalize', marginTop: '2px' }}>
                          {booking.service?.replace('-', ' ')}
                        </div>
                      </div>
                      <div style={{
                        display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0,
                        padding: '5px 12px', borderRadius: '8px',
                        fontSize: '11px', fontWeight: '800', textTransform: 'capitalize',
                        background: badge.bg, color: badge.color,
                      }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: badge.dot }} />
                        {booking.status}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Quick Actions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
            className="lg:col-span-1"
          >
            <h2 style={{ fontSize: '18px', fontWeight: '800', color: d ? '#ffffff' : '#0f172a', marginBottom: '4px' }}>Quick Actions</h2>
            {quickLinks.map((link, idx) => (
              <motion.div key={link.label} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + idx * 0.08 }}>
                <Link to={link.path} style={{
                  display: 'flex', alignItems: 'center', gap: '14px', padding: '16px', borderRadius: '16px',
                  textDecoration: 'none', transition: 'all 0.3s',
                  background: d ? 'rgba(30,41,59,0.8)' : '#ffffff',
                  border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.6)'}`,
                  boxShadow: d ? 'none' : '0 1px 3px rgba(0,0,0,0.04)',
                }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '13px', flexShrink: 0,
                    background: link.grad, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                    transition: 'transform 0.3s',
                  }}>
                    <link.icon style={{ width: '22px', height: '22px', color: '#ffffff' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: d ? '#ffffff' : '#0f172a' }}>{link.label}</div>
                    <div style={{ fontSize: '12px', marginTop: '2px', color: d ? '#64748b' : '#94a3b8' }}>{link.desc}</div>
                  </div>
                  <HiArrowRight style={{ width: '16px', height: '16px', flexShrink: 0, color: d ? '#475569' : '#cbd5e1' }} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
