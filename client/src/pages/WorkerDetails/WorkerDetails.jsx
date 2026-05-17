import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiStar, HiLocationMarker, HiBriefcase, HiClock, HiChat, HiCalendar, HiCheckCircle, HiHeart, HiPhone } from 'react-icons/hi';
import { useTheme } from '../../hooks/useTheme';
import { useAuth } from '../../hooks/useAuth';
import { getWorkerById, getWorkerReviews, addFavorite, removeFavorite, createBooking } from '../../services/dataService';
import StarRating from '../../components/ui/StarRating';
import Modal from '../../components/ui/Modal';
import LoadingSkeleton from '../../components/ui/LoadingSkeleton';
import toast from 'react-hot-toast';

const WorkerDetails = () => {
  const { id } = useParams();
  const { theme } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [worker, setWorker] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [bookingData, setBookingData] = useState({ date: '', timeSlot: '09:00-12:00', notes: '', address: '' });
  const [bookingLoading, setBookingLoading] = useState(false);
  const d = theme === 'dark';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [workerRes, reviewsRes] = await Promise.all([getWorkerById(id), getWorkerReviews(id)]);
        setWorker(workerRes.data.worker);
        setReviews(reviewsRes.data.reviews || []);
      } catch (err) { toast.error('Failed to load worker profile'); } finally { setLoading(false); }
    };
    fetchData();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setBookingLoading(true);
    try {
      await createBooking({ workerId: id, service: worker.services?.[0] || 'general', ...bookingData });
      toast.success('Booking created successfully!');
      setShowBooking(false);
      setBookingData({ date: '', timeSlot: '09:00-12:00', notes: '', address: '' });
      navigate('/bookings');
    } catch (err) { toast.error(err.response?.data?.message || 'Booking failed'); } finally { setBookingLoading(false); }
  };

  const handleFavorite = async () => {
    if (!user) { navigate('/login'); return; }
    try {
      if (isFavorite) { await removeFavorite(id); setIsFavorite(false); toast.success('Removed from favorites'); }
      else { await addFavorite(id); setIsFavorite(true); toast.success('Added to favorites'); }
    } catch (err) { toast.error('Failed to update favorites'); }
  };

  const handleChat = () => {
    if (!user) { navigate('/login'); return; }
    const roomId = [user.id || user._id, id].sort().join('_');
    navigate(`/chat?room=${roomId}&name=${worker.name}`);
  };

  const serviceLabels = {
    'electrician': 'Electrician', 'plumber': 'Plumber', 'ac-repair': 'AC Repair',
    'carpenter': 'Carpenter', 'painter': 'Painter', 'cleaner': 'Cleaner',
    'mechanic': 'Mechanic', 'pest-control': 'Pest Control',
  };

  const container = { maxWidth: '960px', margin: '0 auto', padding: '0 24px' };

  const cardStyle = {
    borderRadius: '20px', padding: '24px',
    background: d ? 'rgba(30,41,59,0.8)' : '#ffffff',
    border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.6)'}`,
    boxShadow: d ? 'none' : '0 1px 4px rgba(0,0,0,0.04)',
  };

  const inputStyle = {
    width: '100%', padding: '10px 16px', borderRadius: '12px',
    border: `2px solid ${d ? 'rgba(51,65,85,0.5)' : '#e2e8f0'}`,
    background: d ? 'rgba(51,65,85,0.3)' : '#ffffff',
    fontSize: '14px', color: d ? '#ffffff' : '#0f172a',
    outline: 'none', fontFamily: 'Inter, system-ui, sans-serif',
  };

  const labelStyle = {
    display: 'block', fontSize: '13px', fontWeight: '700',
    marginBottom: '6px', color: d ? '#cbd5e1' : '#334155',
  };

  if (loading) return <div style={{ ...container, paddingTop: '36px' }}><LoadingSkeleton type="profile" count={1} /></div>;
  if (!worker) return <div style={{ textAlign: 'center', padding: '80px 16px', fontSize: '16px', color: '#94a3b8' }}>Worker not found</div>;

  return (
    <div style={{ minHeight: '100vh', background: d ? '#0B1120' : '#F8FAFC' }}>
      <div style={{ ...container, paddingTop: '32px', paddingBottom: '48px' }}>
        {/* Profile Header Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{
            borderRadius: '24px', overflow: 'hidden',
            background: d ? 'rgba(30,41,59,0.8)' : '#ffffff',
            border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.6)'}`,
            boxShadow: d ? '0 8px 30px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.06)',
          }}>
          {/* Gradient Banner */}
          <div style={{
            height: '140px', width: '100%', position: 'relative',
            background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #06B6D4 100%)',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 0%, transparent 60%)',
            }} />
          </div>

          {/* Profile Info */}
          <div style={{ padding: '0 28px 28px', marginTop: '-52px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '18px' }}>
              {/* Avatar */}
              <div style={{
                width: '100px', height: '100px', borderRadius: '22px', flexShrink: 0,
                background: worker.avatar ? 'transparent' : 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#ffffff', fontSize: '36px', fontWeight: '800',
                border: `4px solid ${d ? '#0B1120' : '#ffffff'}`,
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                overflow: 'hidden',
              }}>
                {worker.avatar ? (
                  <img src={worker.avatar} alt={worker.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : worker.name?.[0]?.toUpperCase()}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: '200px', paddingTop: '56px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <h1 style={{ fontSize: '24px', fontWeight: '800', color: d ? '#ffffff' : '#0f172a', letterSpacing: '-0.02em' }}>
                    {worker.name}
                  </h1>
                  {worker.verified && <HiCheckCircle style={{ width: '24px', height: '24px', color: '#10B981' }} />}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
                  <StarRating rating={worker.rating || 0} />
                  <span style={{ fontSize: '13px', color: d ? '#64748b' : '#94a3b8' }}>({worker.reviewCount} reviews)</span>
                  {worker.location?.address && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: d ? '#64748b' : '#94a3b8' }}>
                      <HiLocationMarker style={{ width: '16px', height: '16px', color: '#818CF8' }} /> {worker.location.address}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {worker.services?.map((s) => (
                    <span key={s} style={{
                      padding: '5px 14px', borderRadius: '100px',
                      fontSize: '12px', fontWeight: '700',
                      background: d ? 'rgba(99,102,241,0.12)' : '#EEF2FF',
                      color: d ? '#A5B4FC' : '#4338CA',
                    }}>
                      {serviceLabels[s] || s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '24px' }}>
              <button onClick={() => setShowBooking(true)} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '12px 24px', borderRadius: '14px', border: 'none',
                fontSize: '14px', fontWeight: '700', color: '#ffffff', cursor: 'pointer',
                background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                boxShadow: '0 6px 20px rgba(79,70,229,0.3)',
                transition: 'all 0.2s', fontFamily: 'Inter, system-ui, sans-serif',
              }}>
                <HiCalendar style={{ width: '18px', height: '18px' }} /> Book Now
              </button>
              <button onClick={handleChat} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '12px 24px', borderRadius: '14px',
                fontSize: '14px', fontWeight: '700', cursor: 'pointer',
                color: d ? '#A5B4FC' : '#4F46E5',
                background: 'transparent',
                border: `2px solid ${d ? 'rgba(99,102,241,0.4)' : '#4F46E5'}`,
                transition: 'all 0.2s', fontFamily: 'Inter, system-ui, sans-serif',
              }}>
                <HiChat style={{ width: '18px', height: '18px' }} /> Chat
              </button>
              <button onClick={handleFavorite} style={{
                padding: '12px 16px', borderRadius: '14px', border: 'none', cursor: 'pointer',
                background: isFavorite ? (d ? 'rgba(239,68,68,0.12)' : '#FEF2F2') : (d ? 'rgba(51,65,85,0.5)' : '#f1f5f9'),
                color: isFavorite ? '#EF4444' : (d ? '#94a3b8' : '#64748b'),
                transition: 'all 0.2s',
              }}>
                <HiHeart style={{ width: '22px', height: '22px' }} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: '20px', marginTop: '24px' }}>
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} className="lg:col-span-2">
            {/* About */}
            <div style={cardStyle}>
              <h2 style={{ fontSize: '17px', fontWeight: '800', marginBottom: '12px', color: d ? '#ffffff' : '#0f172a' }}>About</h2>
              <p style={{ fontSize: '14px', lineHeight: '1.8', color: d ? '#cbd5e1' : '#475569' }}>{worker.bio || 'No bio provided.'}</p>
            </div>

            {/* Skills */}
            {worker.skills?.length > 0 && (
              <div style={cardStyle}>
                <h2 style={{ fontSize: '17px', fontWeight: '800', marginBottom: '12px', color: d ? '#ffffff' : '#0f172a' }}>Skills</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {worker.skills.map((skill) => (
                    <span key={skill} style={{
                      padding: '6px 14px', borderRadius: '10px',
                      fontSize: '12px', fontWeight: '700',
                      background: d ? 'rgba(51,65,85,0.5)' : '#f1f5f9',
                      color: d ? '#cbd5e1' : '#475569',
                    }}>{skill}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            <div style={cardStyle}>
              <h2 style={{ fontSize: '17px', fontWeight: '800', marginBottom: '16px', color: d ? '#ffffff' : '#0f172a' }}>Reviews ({reviews.length})</h2>
              {reviews.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {reviews.map((review) => (
                    <div key={review._id} style={{
                      padding: '16px', borderRadius: '14px',
                      background: d ? 'rgba(51,65,85,0.3)' : '#f8fafc',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                        <div style={{
                          width: '34px', height: '34px', borderRadius: '50%',
                          background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: '#ffffff', fontSize: '12px', fontWeight: '700',
                        }}>{review.user?.name?.[0] || 'U'}</div>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: '700', color: d ? '#ffffff' : '#0f172a' }}>{review.user?.name || 'User'}</div>
                          <StarRating rating={review.rating} size="sm" showValue={false} />
                        </div>
                      </div>
                      <p style={{ fontSize: '13px', lineHeight: '1.7', color: d ? '#cbd5e1' : '#475569' }}>{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '14px', color: d ? '#64748b' : '#94a3b8' }}>No reviews yet.</p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} className="lg:col-span-1">
            {/* Details */}
            <div style={cardStyle}>
              <h3 style={{ fontSize: '17px', fontWeight: '800', marginBottom: '18px', color: d ? '#ffffff' : '#0f172a' }}>Details</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {[
                  { icon: HiBriefcase, label: 'Experience', value: `${worker.experience} years` },
                  { icon: HiClock, label: 'Completed Jobs', value: worker.completedJobs },
                  { icon: HiPhone, label: 'Phone', value: worker.phone },
                ].map((item) => (
                  <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '12px', flexShrink: 0,
                      background: d ? 'rgba(99,102,241,0.1)' : '#EEF2FF',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <item.icon style={{ width: '20px', height: '20px', color: '#6366F1' }} />
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: '600', color: d ? '#64748b' : '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</div>
                      <div style={{ fontSize: '14px', fontWeight: '700', color: d ? '#ffffff' : '#0f172a' }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div style={cardStyle}>
              <h3 style={{ fontSize: '17px', fontWeight: '800', marginBottom: '10px', color: d ? '#ffffff' : '#0f172a' }}>Pricing</h3>
              <div style={{ fontSize: '36px', fontWeight: '900', color: '#6366F1', letterSpacing: '-0.03em' }}>
                ₹{worker.pricing?.hourly || 0}<span style={{ fontSize: '14px', fontWeight: '500', color: d ? '#64748b' : '#94a3b8' }}>/hr</span>
              </div>
              <div style={{ fontSize: '12px', marginTop: '4px', color: d ? '#64748b' : '#94a3b8' }}>Min charge: ₹{worker.pricing?.minimum || 0}</div>
            </div>

            {/* Availability */}
            <div style={cardStyle}>
              <h3 style={{ fontSize: '17px', fontWeight: '800', marginBottom: '10px', color: d ? '#ffffff' : '#0f172a' }}>Availability</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '700' }}>
                <div style={{
                  width: '10px', height: '10px', borderRadius: '50%',
                  background: worker.availability?.isAvailable ? '#10B981' : '#EF4444',
                  boxShadow: worker.availability?.isAvailable ? '0 0 8px rgba(16,185,129,0.4)' : 'none',
                }} />
                <span style={{ color: worker.availability?.isAvailable ? '#10B981' : '#EF4444' }}>
                  {worker.availability?.isAvailable ? 'Available Now' : 'Currently Busy'}
                </span>
              </div>
              <div style={{ fontSize: '12px', marginTop: '8px', color: d ? '#64748b' : '#94a3b8' }}>
                {worker.availability?.workingHours?.start} - {worker.availability?.workingHours?.end}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <Modal isOpen={showBooking} onClose={() => setShowBooking(false)} title="Book Service">
        <form onSubmit={handleBooking} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={labelStyle}>Date</label>
            <input type="date" value={bookingData.date} onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
              required min={new Date().toISOString().split('T')[0]} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Time Slot</label>
            <select value={bookingData.timeSlot} onChange={(e) => setBookingData({ ...bookingData, timeSlot: e.target.value })} style={inputStyle}>
              <option value="09:00-12:00">Morning (9AM - 12PM)</option>
              <option value="12:00-15:00">Afternoon (12PM - 3PM)</option>
              <option value="15:00-18:00">Evening (3PM - 6PM)</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Address</label>
            <input type="text" value={bookingData.address} onChange={(e) => setBookingData({ ...bookingData, address: e.target.value })}
              placeholder="Your address" required style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Notes (optional)</label>
            <textarea value={bookingData.notes} onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
              rows={3} placeholder="Describe the issue..." style={{ ...inputStyle, resize: 'none' }} />
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            paddingTop: '12px', borderTop: `1px solid ${d ? 'rgba(51,65,85,0.4)' : '#e2e8f0'}`,
          }}>
            <div style={{ fontSize: '20px', fontWeight: '900', color: '#6366F1' }}>₹{worker?.pricing?.hourly}/hr</div>
            <button type="submit" disabled={bookingLoading} style={{
              padding: '12px 24px', borderRadius: '14px', border: 'none',
              fontSize: '14px', fontWeight: '700', color: '#ffffff', cursor: 'pointer',
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              opacity: bookingLoading ? 0.5 : 1,
              fontFamily: 'Inter, system-ui, sans-serif',
            }}>
              {bookingLoading ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default WorkerDetails;
