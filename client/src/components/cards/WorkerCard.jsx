import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiStar, HiLocationMarker, HiBriefcase, HiClock, HiCheckCircle } from 'react-icons/hi';
import { useTheme } from '../../hooks/useTheme';

const serviceLabels = {
  'electrician': 'Electrician', 'plumber': 'Plumber', 'ac-repair': 'AC Repair',
  'carpenter': 'Carpenter', 'painter': 'Painter', 'cleaner': 'Cleaner',
  'mechanic': 'Mechanic', 'pest-control': 'Pest Control', 'appliance-repair': 'Appliance Repair',
  'gardener': 'Gardener', 'mason': 'Mason', 'welder': 'Welder',
  'locksmith': 'Locksmith', 'moving': 'Moving', 'other': 'Other',
};

const serviceGrads = {
  'electrician': 'linear-gradient(135deg, #F59E0B, #EA580C)', 'plumber': 'linear-gradient(135deg, #3B82F6, #06B6D4)',
  'ac-repair': 'linear-gradient(135deg, #06B6D4, #0D9488)', 'carpenter': 'linear-gradient(135deg, #F97316, #D97706)',
  'painter': 'linear-gradient(135deg, #A855F7, #EC4899)', 'cleaner': 'linear-gradient(135deg, #10B981, #16A34A)',
  'mechanic': 'linear-gradient(135deg, #EF4444, #F43F5E)', 'pest-control': 'linear-gradient(135deg, #84CC16, #16A34A)',
  'appliance-repair': 'linear-gradient(135deg, #6366F1, #7C3AED)', 'gardener': 'linear-gradient(135deg, #22C55E, #059669)',
};

const WorkerCard = ({ worker }) => {
  const { theme } = useTheme();
  const d = theme === 'dark';
  const topGrad = serviceGrads[worker.services?.[0]] || 'linear-gradient(135deg, #6366F1, #7C3AED)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <Link to={`/workers/${worker._id}`} style={{
        display: 'block', borderRadius: '20px', overflow: 'hidden', textDecoration: 'none',
        background: d ? 'rgba(30,41,59,0.9)' : '#ffffff',
        border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.6)'}`,
        boxShadow: d ? 'none' : '0 1px 4px rgba(0,0,0,0.04)',
        transition: 'all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      }}>
        {/* Top accent */}
        <div style={{ height: '5px', width: '100%', background: topGrad }} />

        <div style={{ padding: '20px' }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '16px' }}>
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <div style={{
                width: '56px', height: '56px', borderRadius: '16px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#ffffff', fontSize: '20px', fontWeight: '800',
                background: worker.avatar ? 'transparent' : 'linear-gradient(135deg, #6366F1, #7C3AED)',
                boxShadow: '0 4px 12px rgba(99,102,241,0.2)',
                overflow: 'hidden',
              }}>
                {worker.avatar ? (
                  <img src={worker.avatar} alt={worker.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  worker.name?.[0]?.toUpperCase()
                )}
              </div>
              {worker.verified && (
                <div style={{
                  position: 'absolute', bottom: '-4px', right: '-4px',
                  width: '22px', height: '22px', background: '#ffffff', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                }}>
                  <HiCheckCircle style={{ width: '18px', height: '18px', color: '#10B981' }} />
                </div>
              )}
              {worker.availability?.isAvailable && (
                <div className="pulse-ring" style={{
                  position: 'absolute', top: '-3px', right: '-3px',
                  width: '14px', height: '14px', borderRadius: '50%',
                  background: '#10B981', border: `2.5px solid ${d ? '#1e293b' : '#ffffff'}`,
                }} />
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 style={{
                fontSize: '15px', fontWeight: '800', lineHeight: '1.3',
                color: d ? '#ffffff' : '#0f172a',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {worker.name}
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                <HiStar style={{ width: '16px', height: '16px', color: '#FBBF24' }} />
                <span style={{ fontSize: '14px', fontWeight: '800', color: '#F59E0B' }}>{worker.rating?.toFixed(1) || '0.0'}</span>
                <span style={{ fontSize: '12px', color: d ? '#64748b' : '#94a3b8' }}>({worker.reviewCount || 0})</span>
              </div>
              {worker.location?.address && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}>
                  <HiLocationMarker style={{ width: '14px', height: '14px', color: '#818CF8', flexShrink: 0 }} />
                  <span style={{ fontSize: '12px', color: d ? '#64748b' : '#94a3b8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {worker.location.address}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Service Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
            {worker.services?.slice(0, 3).map((service) => (
              <span key={service} style={{
                padding: '4px 10px', borderRadius: '8px',
                fontSize: '11px', fontWeight: '700', letterSpacing: '0.02em',
                background: d ? 'rgba(51,65,85,0.6)' : '#EEF2FF',
                color: d ? '#cbd5e1' : '#4F46E5',
              }}>
                {serviceLabels[service] || service}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '16px',
            paddingTop: '14px',
            borderTop: `1px solid ${d ? 'rgba(51,65,85,0.4)' : 'rgba(226,232,240,0.6)'}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{
                width: '26px', height: '26px', borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: d ? 'rgba(51,65,85,0.5)' : '#f1f5f9',
              }}>
                <HiBriefcase style={{ width: '14px', height: '14px', color: '#6366F1' }} />
              </div>
              <span style={{ fontSize: '12px', fontWeight: '700', color: d ? '#94a3b8' : '#64748b' }}>{worker.experience || 0}y</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{
                width: '26px', height: '26px', borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: d ? 'rgba(51,65,85,0.5)' : '#f1f5f9',
              }}>
                <HiClock style={{ width: '14px', height: '14px', color: '#10B981' }} />
              </div>
              <span style={{ fontSize: '12px', fontWeight: '700', color: d ? '#94a3b8' : '#64748b' }}>{worker.completedJobs || 0} jobs</span>
            </div>
            <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
              <span style={{ fontSize: '20px', fontWeight: '900', color: '#6366F1' }}>₹{worker.pricing?.hourly || 0}</span>
              <span style={{ fontSize: '11px', fontWeight: '600', color: d ? '#64748b' : '#94a3b8' }}>/hr</span>
            </div>
          </div>

          {/* Distance */}
          {worker.distance !== undefined && (
            <div style={{
              marginTop: '12px', padding: '10px', margin: '12px -20px -20px',
              textAlign: 'center', fontSize: '12px', fontWeight: '700',
              letterSpacing: '0.03em',
              background: d ? 'rgba(99,102,241,0.08)' : '#EEF2FF',
              color: d ? '#A5B4FC' : '#4F46E5',
            }}>
              📍 {worker.distance} km away
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default WorkerCard;
