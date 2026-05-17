import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import { HiSearch, HiLocationMarker, HiStar, HiShieldCheck, HiClock, HiChat, HiLightningBolt, HiArrowRight, HiUserGroup, HiCheckCircle, HiThumbUp } from 'react-icons/hi';
import ServiceCard from '../../components/cards/ServiceCard';
import WorkerCard from '../../components/cards/WorkerCard';
import { getTopWorkers } from '../../services/dataService';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const Home = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [topWorkers, setTopWorkers] = useState([]);
  const d = theme === 'dark';

  useEffect(() => {
    const fetchTopWorkers = async () => {
      try { const res = await getTopWorkers(); setTopWorkers(res.data.workers || []); } catch (e) {}
    };
    fetchTopWorkers();
  }, []);

  const handleSearch = (e) => { e.preventDefault(); navigate(`/search?q=${encodeURIComponent(searchQuery)}`); };

  const services = ['electrician', 'plumber', 'ac-repair', 'carpenter', 'painter', 'cleaner', 'mechanic', 'pest-control', 'appliance-repair', 'gardener'];

  const howItWorks = [
    { step: '01', title: 'Search', desc: 'Find the right professional for your needs nearby.', icon: HiSearch, color: 'from-indigo-500 to-violet-600' },
    { step: '02', title: 'Compare', desc: 'Compare ratings, reviews, pricing and availability.', icon: HiStar, color: 'from-amber-500 to-orange-600' },
    { step: '03', title: 'Book', desc: 'Schedule at your convenience with instant confirmation.', icon: HiCheckCircle, color: 'from-emerald-500 to-teal-600' },
    { step: '04', title: 'Done!', desc: 'Get quality service and leave a review for others.', icon: HiThumbUp, color: 'from-cyan-500 to-blue-600' },
  ];

  const whyUs = [
    { icon: HiShieldCheck, title: 'Verified Professionals', desc: 'All workers are background-checked and verified for your safety.', color: 'from-emerald-500 to-teal-600' },
    { icon: HiClock, title: 'Quick Response', desc: 'Get matched with available workers within minutes.', color: 'from-amber-500 to-orange-600' },
    { icon: HiChat, title: 'Real-time Chat', desc: 'Communicate directly with your service provider anytime.', color: 'from-blue-500 to-cyan-600' },
    { icon: HiLightningBolt, title: 'AI Recommendations', desc: 'Smart matching algorithm finds the best fit for you.', color: 'from-purple-500 to-pink-600' },
    { icon: HiStar, title: 'Rated & Reviewed', desc: 'Transparent ratings from real customers you can trust.', color: 'from-indigo-500 to-violet-600' },
    { icon: HiLocationMarker, title: 'Nearby Results', desc: 'Find professionals closest to your current location.', color: 'from-rose-500 to-red-600' },
  ];

  const stats = [
    { value: '10,000+', label: 'Service Professionals' },
    { value: '50,000+', label: 'Bookings Completed' },
    { value: '4.8', label: 'Average Rating' },
    { value: '100+', label: 'Cities Covered' },
  ];

  const testimonials = [
    { name: 'Anjali Mehta', role: 'Homeowner, Delhi', text: 'Found an amazing electrician within minutes! The whole booking process was seamless and the worker was incredibly professional.', rating: 5 },
    { name: 'Rahul Singh', role: 'Business Owner, Gurgaon', text: 'ServiceFinder saved our office during an emergency plumbing situation. The response time was incredible!', rating: 5 },
    { name: 'Priya Kapoor', role: 'Apartment Resident, Noida', text: 'The AC repair technician was punctual, professional, and fixed everything perfectly. Will definitely use again!', rating: 5 },
  ];

  const sectionStyle = (alt) => ({
    padding: '80px 0',
    background: alt ? (d ? '#0d1424' : '#ffffff') : (d ? '#0B1120' : '#F8FAFC'),
  });

  const containerStyle = {
    maxWidth: '1280px', margin: '0 auto', padding: '0 24px',
  };

  const headingStyle = {
    fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: '800',
    lineHeight: '1.15', color: d ? '#ffffff' : '#0f172a',
    letterSpacing: '-0.03em',
  };

  return (
    <div style={{ overflow: 'hidden' }}>
      {/* ═══════════ HERO ═══════════ */}
      <section className="gradient-hero" style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        {/* Decorative orbs */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div className="animate-float" style={{ position: 'absolute', top: '10%', left: '5%', width: '500px', height: '500px', background: 'rgba(99,102,241,0.08)', borderRadius: '50%', filter: 'blur(120px)' }} />
          <div className="animate-float" style={{ position: 'absolute', bottom: '10%', right: '5%', width: '600px', height: '600px', background: 'rgba(124,58,237,0.08)', borderRadius: '50%', filter: 'blur(120px)', animationDelay: '1.5s' }} />
          <div className="animate-float" style={{ position: 'absolute', top: '40%', left: '50%', width: '400px', height: '400px', background: 'rgba(6,182,212,0.06)', borderRadius: '50%', filter: 'blur(100px)', animationDelay: '3s' }} />
          <div className="grid-pattern" style={{ position: 'absolute', inset: 0 }} />
        </div>

        <div style={{ ...containerStyle, position: 'relative', padding: '80px 24px 100px' }}>
          <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center' }}>
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.div variants={fadeUp} className="glass" style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                padding: '8px 20px', borderRadius: '100px',
                fontSize: '13px', color: '#c7d2fe', fontWeight: '600', marginBottom: '32px',
              }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#34d399', animation: 'pulse-ring 2s infinite' }} />
                Trusted by 50,000+ customers across India
              </motion.div>

              <motion.h1 variants={fadeUp} style={{
                fontSize: 'clamp(2.2rem, 5.5vw, 4.2rem)', fontWeight: '900',
                color: '#ffffff', lineHeight: '1.08', marginBottom: '28px',
                letterSpacing: '-0.04em',
              }}>
                Find Trusted{' '}
                <span style={{
                  background: 'linear-gradient(135deg, #818CF8, #A78BFA, #22D3EE)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>
                  Local Experts
                </span>
                <br />Near You
              </motion.h1>

              <motion.p variants={fadeUp} style={{
                fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: 'rgba(203,213,225,0.9)',
                marginBottom: '44px', maxWidth: '600px', margin: '0 auto 44px',
                lineHeight: '1.7', fontWeight: '400',
              }}>
                Book verified electricians, plumbers, AC technicians, carpenters, and more — right from your phone. Quality service, guaranteed.
              </motion.p>

              {/* Search Bar */}
              <motion.form variants={fadeUp} onSubmit={handleSearch} style={{ maxWidth: '640px', margin: '0 auto' }}>
                <div className="glass" style={{
                  display: 'flex', flexWrap: 'wrap', gap: '10px',
                  padding: '10px', borderRadius: '18px',
                }}>
                  <div style={{
                    flex: '1 1 300px', display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '12px 18px', borderRadius: '12px',
                    background: '#ffffff', boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  }}>
                    <HiSearch style={{ width: '20px', height: '20px', color: '#6366F1', flexShrink: 0 }} />
                    <input
                      type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="What service do you need?"
                      style={{
                        flex: 1, border: 'none', outline: 'none', background: 'transparent',
                        fontSize: '15px', fontWeight: '500', color: '#0f172a',
                        fontFamily: 'Inter, system-ui, sans-serif',
                      }}
                    />
                  </div>
                  <button type="submit" style={{
                    padding: '12px 30px', borderRadius: '12px', border: 'none',
                    fontWeight: '700', fontSize: '15px', color: '#ffffff', cursor: 'pointer',
                    background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
                    boxShadow: '0 6px 20px rgba(79,70,229,0.35)',
                    transition: 'all 0.2s', fontFamily: 'Inter, system-ui, sans-serif',
                  }}>
                    Search
                  </button>
                </div>
              </motion.form>

              <motion.div variants={fadeUp} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginTop: '28px' }}>
                {['Electrician', 'Plumber', 'AC Repair', 'Painter', 'Carpenter'].map((s) => (
                  <Link key={s} to={`/search?category=${s.toLowerCase().replace(' ', '-')}`}
                    className="glass" style={{
                      padding: '6px 16px', borderRadius: '100px',
                      fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.65)',
                      textDecoration: 'none', transition: 'all 0.2s',
                    }}>
                    {s}
                  </Link>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '100px',
          background: `linear-gradient(to top, ${d ? '#0B1120' : '#F8FAFC'}, transparent)`,
        }} />
      </section>

      {/* ═══════════ POPULAR SERVICES ═══════════ */}
      <section style={sectionStyle(false)}>
        <div style={containerStyle}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} style={{ textAlign: 'center', marginBottom: '56px' }}>
            <motion.p variants={fadeUp} style={{ fontSize: '12px', fontWeight: '700', color: '#6366F1', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>What we offer</motion.p>
            <motion.h2 variants={fadeUp} style={headingStyle}>
              Popular <span className="text-gradient">Services</span>
            </motion.h2>
            <motion.p variants={fadeUp} style={{ fontSize: '15px', color: d ? '#64748b' : '#94a3b8', marginTop: '12px', maxWidth: '500px', margin: '12px auto 0' }}>
              Browse our most requested service categories
            </motion.p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px' }}>
            {services.map((s, i) => <ServiceCard key={s} serviceKey={s} delay={i} />)}
          </div>
        </div>
      </section>

      {/* ═══════════ TOP WORKERS ═══════════ */}
      {topWorkers.length > 0 && (
        <section style={sectionStyle(true)}>
          <div style={containerStyle}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '48px', gap: '16px' }}>
              <div>
                <motion.p variants={fadeUp} style={{ fontSize: '12px', fontWeight: '700', color: '#6366F1', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>Top rated</motion.p>
                <motion.h2 variants={fadeUp} style={headingStyle}>
                  Our Best <span className="text-gradient">Professionals</span>
                </motion.h2>
              </div>
              <motion.div variants={fadeUp}>
                <Link to="/search" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '10px 22px', borderRadius: '12px',
                  fontSize: '13px', fontWeight: '700', textDecoration: 'none',
                  color: '#4F46E5', background: d ? 'rgba(79,70,229,0.1)' : '#EEF2FF',
                  transition: 'all 0.2s',
                }}>
                  View All <HiArrowRight />
                </Link>
              </motion.div>
            </motion.div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '20px' }}>
              {topWorkers.slice(0, 8).map((w) => <WorkerCard key={w._id} worker={w} />)}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════ HOW IT WORKS ═══════════ */}
      <section id="how-it-works" style={sectionStyle(false)}>
        <div style={containerStyle}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} style={{ textAlign: 'center', marginBottom: '64px' }}>
            <motion.p variants={fadeUp} style={{ fontSize: '12px', fontWeight: '700', color: '#6366F1', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>Simple process</motion.p>
            <motion.h2 variants={fadeUp} style={headingStyle}>
              How It <span className="text-gradient">Works</span>
            </motion.h2>
            <motion.p variants={fadeUp} style={{ fontSize: '15px', color: d ? '#64748b' : '#94a3b8', marginTop: '12px' }}>
              Get your work done in just 4 simple steps
            </motion.p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '32px', position: 'relative' }}>
            {howItWorks.map((item, idx) => (
              <motion.div key={item.step} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: idx * 0.15, duration: 0.6 }} style={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
                <div className={`bg-gradient-to-br ${item.color}`} style={{
                  width: '72px', height: '72px', borderRadius: '18px',
                  margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                  outline: `4px solid ${d ? '#0B1120' : '#F8FAFC'}`,
                }}>
                  <item.icon style={{ width: '32px', height: '32px', color: '#ffffff' }} />
                </div>
                <div style={{ fontSize: '11px', fontWeight: '800', letterSpacing: '0.2em', marginBottom: '8px', color: d ? '#818CF8' : '#4F46E5' }}>STEP {item.step}</div>
                <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '8px', color: d ? '#ffffff' : '#0f172a' }}>{item.title}</h3>
                <p style={{ fontSize: '13.5px', lineHeight: '1.7', maxWidth: '220px', margin: '0 auto', color: d ? '#64748b' : '#94a3b8' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHY CHOOSE US ═══════════ */}
      <section style={sectionStyle(true)}>
        <div style={containerStyle}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} style={{ textAlign: 'center', marginBottom: '56px' }}>
            <motion.p variants={fadeUp} style={{ fontSize: '12px', fontWeight: '700', color: '#6366F1', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>Why us</motion.p>
            <motion.h2 variants={fadeUp} style={headingStyle}>
              Why Choose <span className="text-gradient">ServiceFinder</span>
            </motion.h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
            {whyUs.map((item, idx) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: idx * 0.08, duration: 0.5 }}
                style={{
                  padding: '28px', borderRadius: '20px', cursor: 'default',
                  background: d ? 'rgba(30,41,59,0.8)' : '#ffffff',
                  border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.8)'}`,
                  transition: 'all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
                className="card-elevated"
              >
                <div className={`bg-gradient-to-br ${item.color}`} style={{
                  width: '52px', height: '52px', borderRadius: '16px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.12)', marginBottom: '20px',
                  transition: 'transform 0.3s',
                }}>
                  <item.icon style={{ width: '26px', height: '26px', color: '#ffffff' }} />
                </div>
                <h3 style={{ fontSize: '17px', fontWeight: '800', marginBottom: '8px', color: d ? '#ffffff' : '#0f172a' }}>{item.title}</h3>
                <p style={{ fontSize: '13.5px', lineHeight: '1.7', color: d ? '#64748b' : '#94a3b8' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ STATISTICS ═══════════ */}
      <section className="gradient-stats" style={{ padding: '80px 0' }}>
        <div style={{ ...containerStyle, position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '40px' }}>
            {stats.map((stat, idx) => (
              <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: idx * 0.1, duration: 0.5 }} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: '900', color: '#ffffff', marginBottom: '8px', letterSpacing: '-0.03em' }}>{stat.value}</div>
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', fontWeight: '600', letterSpacing: '0.05em' }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section style={sectionStyle(false)}>
        <div style={containerStyle}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} style={{ textAlign: 'center', marginBottom: '56px' }}>
            <motion.p variants={fadeUp} style={{ fontSize: '12px', fontWeight: '700', color: '#6366F1', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>Testimonials</motion.p>
            <motion.h2 variants={fadeUp} style={headingStyle}>
              What Our <span className="text-gradient">Customers Say</span>
            </motion.h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {testimonials.map((t, idx) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: idx * 0.12, duration: 0.5 }}
                style={{
                  padding: '28px', borderRadius: '20px', position: 'relative',
                  background: d ? 'rgba(30,41,59,0.8)' : '#ffffff',
                  border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.8)'}`,
                  boxShadow: d ? 'none' : '0 1px 4px rgba(0,0,0,0.04)',
                }}>
                <div style={{ position: 'absolute', top: '16px', right: '20px', fontSize: '52px', fontFamily: 'serif', color: d ? 'rgba(99,102,241,0.08)' : 'rgba(99,102,241,0.07)', lineHeight: 1 }}>"</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2px', marginBottom: '16px' }}>
                  {[...Array(t.rating)].map((_, i) => <HiStar key={i} style={{ width: '18px', height: '18px', color: '#FBBF24' }} />)}
                </div>
                <p style={{ fontSize: '14px', lineHeight: '1.85', marginBottom: '24px', color: d ? '#cbd5e1' : '#475569' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #4F46E5, #7C3AED, #06B6D4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#ffffff', fontWeight: '700', fontSize: '15px',
                    boxShadow: '0 4px 12px rgba(79,70,229,0.25)',
                  }}>{t.name[0]}</div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: d ? '#ffffff' : '#0f172a' }}>{t.name}</div>
                    <div style={{ fontSize: '12px', color: d ? '#64748b' : '#94a3b8' }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section style={sectionStyle(true)}>
        <div style={{ ...containerStyle, maxWidth: '800px', textAlign: 'center' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} style={{
              fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontWeight: '900',
              marginBottom: '20px', lineHeight: '1.15', color: d ? '#ffffff' : '#0f172a',
              letterSpacing: '-0.03em',
            }}>
              Ready to get started?
            </motion.h2>
            <motion.p variants={fadeUp} style={{
              fontSize: '16px', marginBottom: '40px', maxWidth: '540px', margin: '0 auto 40px',
              color: d ? '#64748b' : '#94a3b8', lineHeight: '1.7',
            }}>
              Join thousands of satisfied customers who trust ServiceFinder for their home service needs.
            </motion.p>
            <motion.div variants={fadeUp} style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center' }}>
              <Link to="/signup" className="btn-glow" style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                padding: '14px 30px', borderRadius: '14px',
                fontSize: '15px', fontWeight: '700', color: '#ffffff', textDecoration: 'none',
                background: 'linear-gradient(135deg, #4F46E5, #7C3AED, #06B6D4)',
                boxShadow: '0 8px 24px rgba(79,70,229,0.3)',
                transition: 'all 0.2s',
              }}>
                <HiUserGroup style={{ width: '20px', height: '20px' }} /> Sign Up as Customer
              </Link>
              <Link to="/signup?role=worker" style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                padding: '14px 30px', borderRadius: '14px',
                fontSize: '15px', fontWeight: '700', textDecoration: 'none',
                color: d ? '#818CF8' : '#4F46E5',
                border: `2px solid ${d ? 'rgba(99,102,241,0.4)' : '#4F46E5'}`,
                background: 'transparent', transition: 'all 0.2s',
              }}>
                Join as Professional
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
