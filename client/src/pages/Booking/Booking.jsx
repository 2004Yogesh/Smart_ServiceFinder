import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiCalendar, HiClock, HiUser, HiCheckCircle, HiXCircle } from 'react-icons/hi';
import { useTheme } from '../../hooks/useTheme';
import { useAuth } from '../../hooks/useAuth';
import { getBookings, updateBookingStatus } from '../../services/dataService';
import LoadingSkeleton from '../../components/ui/LoadingSkeleton';
import EmptyState from '../../components/ui/EmptyState';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const Booking = () => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const d = theme === 'dark';

  useEffect(() => { fetchBookings(); }, [filter]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter) params.status = filter;
      const res = await getBookings(params);
      setBookings(res.data.bookings || []);
    } catch (err) { toast.error('Failed to load bookings'); } finally { setLoading(false); }
  };

  const handleStatus = async (id, status) => {
    try {
      await updateBookingStatus(id, status);
      toast.success(`Booking ${status}`);
      fetchBookings();
    } catch (err) { toast.error('Failed to update status'); }
  };

  const statusColors = {
    pending: { bg: d ? 'rgba(245,158,11,0.12)' : '#FFFBEB', color: d ? '#FBBF24' : '#D97706' },
    accepted: { bg: d ? 'rgba(59,130,246,0.12)' : '#EFF6FF', color: d ? '#60A5FA' : '#2563EB' },
    'in-progress': { bg: d ? 'rgba(99,102,241,0.12)' : '#EEF2FF', color: d ? '#818CF8' : '#4F46E5' },
    completed: { bg: d ? 'rgba(16,185,129,0.12)' : '#ECFDF5', color: d ? '#34D399' : '#059669' },
    cancelled: { bg: d ? 'rgba(239,68,68,0.12)' : '#FEF2F2', color: d ? '#F87171' : '#DC2626' },
  };

  const filters = ['', 'pending', 'accepted', 'in-progress', 'completed', 'cancelled'];

  const btnStyle = (active) => ({
    padding: '8px 18px', borderRadius: '12px', border: 'none',
    fontSize: '12px', fontWeight: '700', cursor: 'pointer',
    textTransform: 'capitalize', transition: 'all 0.2s',
    fontFamily: 'Inter, system-ui, sans-serif',
    ...(active ? {
      background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
      color: '#ffffff', boxShadow: '0 4px 12px rgba(79,70,229,0.3)',
    } : {
      background: d ? 'rgba(51,65,85,0.5)' : '#ffffff',
      color: d ? '#cbd5e1' : '#64748b',
      border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : '#e2e8f0'}`,
    }),
  });

  return (
    <div style={{ minHeight: '100vh', background: d ? '#0B1120' : '#F8FAFC' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '36px 24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '24px', color: d ? '#ffffff' : '#0f172a', letterSpacing: '-0.02em' }}>My Bookings</h1>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} style={btnStyle(filter === f)}>
              {f || 'All'}
            </button>
          ))}
        </div>

        {loading ? <LoadingSkeleton type="list" count={4} /> : bookings.length === 0 ? (
          <EmptyState icon={HiCalendar} title="No bookings yet" message="Book a service professional to get started" />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {bookings.map((booking) => {
              const sc = statusColors[booking.status] || statusColors.pending;
              return (
                <motion.div key={booking._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  style={{
                    borderRadius: '18px', padding: '20px',
                    background: d ? 'rgba(30,41,59,0.8)' : '#ffffff',
                    border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.6)'}`,
                    boxShadow: d ? 'none' : '0 1px 3px rgba(0,0,0,0.04)',
                  }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                      <div style={{
                        width: '48px', height: '48px', borderRadius: '14px', flexShrink: 0,
                        background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#ffffff', fontWeight: '800', fontSize: '16px',
                      }}>
                        {user?.role === 'worker' ? (booking.user?.name?.[0] || 'U') : (booking.worker?.name?.[0] || 'W')}
                      </div>
                      <div>
                        <h3 style={{ fontWeight: '700', fontSize: '15px', color: d ? '#ffffff' : '#0f172a' }}>
                          {user?.role === 'worker' ? booking.user?.name : booking.worker?.name}
                        </h3>
                        <p style={{ fontSize: '13px', textTransform: 'capitalize', color: d ? '#64748b' : '#94a3b8', marginTop: '2px' }}>
                          {booking.service?.replace('-', ' ')}
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: d ? '#64748b' : '#94a3b8' }}>
                            <HiCalendar style={{ width: '14px', height: '14px' }} />
                            {booking.date ? format(new Date(booking.date), 'MMM dd, yyyy') : 'N/A'}
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: d ? '#64748b' : '#94a3b8' }}>
                            <HiClock style={{ width: '14px', height: '14px' }} />
                            {booking.timeSlot || 'Flexible'}
                          </span>
                        </div>
                        {booking.notes && (
                          <p style={{ fontSize: '12px', marginTop: '8px', color: d ? '#64748b' : '#94a3b8' }}>Note: {booking.notes}</p>
                        )}
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', flexShrink: 0 }}>
                      <span style={{
                        padding: '5px 14px', borderRadius: '100px',
                        fontSize: '12px', fontWeight: '700', textTransform: 'capitalize',
                        background: sc.bg, color: sc.color,
                      }}>
                        {booking.status}
                      </span>
                      <span style={{ fontSize: '20px', fontWeight: '900', color: '#6366F1' }}>₹{booking.price}</span>

                      {user?.role === 'worker' && booking.status === 'pending' && (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button onClick={() => handleStatus(booking._id, 'accepted')} style={{
                            padding: '7px 14px', borderRadius: '10px', border: 'none',
                            fontSize: '12px', fontWeight: '700', cursor: 'pointer',
                            background: '#10B981', color: '#ffffff',
                            display: 'flex', alignItems: 'center', gap: '4px',
                            fontFamily: 'Inter, system-ui, sans-serif',
                          }}>
                            <HiCheckCircle style={{ width: '14px', height: '14px' }} /> Accept
                          </button>
                          <button onClick={() => handleStatus(booking._id, 'cancelled')} style={{
                            padding: '7px 14px', borderRadius: '10px', border: 'none',
                            fontSize: '12px', fontWeight: '700', cursor: 'pointer',
                            background: '#EF4444', color: '#ffffff',
                            display: 'flex', alignItems: 'center', gap: '4px',
                            fontFamily: 'Inter, system-ui, sans-serif',
                          }}>
                            <HiXCircle style={{ width: '14px', height: '14px' }} /> Decline
                          </button>
                        </div>
                      )}
                      {user?.role === 'worker' && booking.status === 'accepted' && (
                        <button onClick={() => handleStatus(booking._id, 'completed')} style={{
                          padding: '7px 14px', borderRadius: '10px', border: 'none',
                          fontSize: '12px', fontWeight: '700', cursor: 'pointer',
                          background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
                          color: '#ffffff', fontFamily: 'Inter, system-ui, sans-serif',
                        }}>
                          Mark Complete
                        </button>
                      )}
                      {user?.role === 'user' && booking.status === 'pending' && (
                        <button onClick={() => handleStatus(booking._id, 'cancelled')} style={{
                          padding: '7px 14px', borderRadius: '10px', border: 'none',
                          fontSize: '12px', fontWeight: '700', cursor: 'pointer',
                          background: 'transparent', color: '#EF4444',
                          fontFamily: 'Inter, system-ui, sans-serif',
                        }}>
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
