import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import { HiLightningBolt, HiCog, HiColorSwatch, HiSparkles, HiShieldCheck, HiHome } from 'react-icons/hi';
import { FaWrench, FaLeaf, FaWater } from 'react-icons/fa';

const serviceData = {
  'electrician': { icon: HiLightningBolt, grad: 'linear-gradient(135deg, #F59E0B, #EA580C)', label: 'Electrician' },
  'plumber': { icon: FaWater, grad: 'linear-gradient(135deg, #3B82F6, #06B6D4)', label: 'Plumber' },
  'ac-repair': { icon: HiCog, grad: 'linear-gradient(135deg, #06B6D4, #0D9488)', label: 'AC Repair' },
  'carpenter': { icon: HiHome, grad: 'linear-gradient(135deg, #F97316, #D97706)', label: 'Carpenter' },
  'painter': { icon: HiColorSwatch, grad: 'linear-gradient(135deg, #A855F7, #EC4899)', label: 'Painter' },
  'cleaner': { icon: HiSparkles, grad: 'linear-gradient(135deg, #10B981, #16A34A)', label: 'Cleaner' },
  'mechanic': { icon: FaWrench, grad: 'linear-gradient(135deg, #EF4444, #F43F5E)', label: 'Mechanic' },
  'pest-control': { icon: HiShieldCheck, grad: 'linear-gradient(135deg, #84CC16, #16A34A)', label: 'Pest Control' },
  'appliance-repair': { icon: HiCog, grad: 'linear-gradient(135deg, #6366F1, #7C3AED)', label: 'Appliance Repair' },
  'gardener': { icon: FaLeaf, grad: 'linear-gradient(135deg, #22C55E, #059669)', label: 'Gardener' },
};

const ServiceCard = ({ serviceKey, delay = 0 }) => {
  const { theme } = useTheme();
  const service = serviceData[serviceKey];
  if (!service) return null;
  const Icon = service.icon;
  const d = theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay * 0.06, duration: 0.5 }}
      whileHover={{ y: -6, scale: 1.03 }}
    >
      <Link
        to={`/search?category=${serviceKey}`}
        style={{
          display: 'block', padding: '28px 16px', borderRadius: '20px',
          textAlign: 'center', textDecoration: 'none',
          background: d ? 'rgba(30,41,59,0.8)' : '#ffffff',
          border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.8)'}`,
          transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          boxShadow: d ? 'none' : '0 1px 3px rgba(0,0,0,0.04)',
        }}
      >
        <div style={{
          width: '56px', height: '56px', borderRadius: '18px',
          margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: service.grad,
          boxShadow: '0 6px 16px rgba(0,0,0,0.12)',
          transition: 'transform 0.3s',
        }}>
          <Icon style={{ width: '26px', height: '26px', color: '#ffffff' }} />
        </div>
        <h3 style={{
          fontSize: '13.5px', fontWeight: '700',
          color: d ? '#ffffff' : '#0f172a',
        }}>
          {service.label}
        </h3>
      </Link>
    </motion.div>
  );
};

export { serviceData };
export default ServiceCard;
