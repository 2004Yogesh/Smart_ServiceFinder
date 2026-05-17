import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSearch, HiAdjustments, HiLocationMarker, HiX } from 'react-icons/hi';
import { useTheme } from '../../hooks/useTheme';
import { useGeolocation } from '../../hooks/useGeolocation';
import { useDebounce } from '../../hooks/useDebounce';
import { searchWorkers } from '../../services/dataService';
import WorkerCard from '../../components/cards/WorkerCard';
import LoadingSkeleton from '../../components/ui/LoadingSkeleton';
import EmptyState from '../../components/ui/EmptyState';

const Search = () => {
  const { theme } = useTheme();
  const d = theme === 'dark';
  const { location: geoLocation } = useGeolocation();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [sort, setSort] = useState('');
  const [minRating, setMinRating] = useState('');
  const debouncedQuery = useDebounce(query, 400);

  const categories = [
    { value: '', label: 'All Services' },
    { value: 'electrician', label: '⚡ Electrician' }, { value: 'plumber', label: '🔧 Plumber' },
    { value: 'ac-repair', label: '❄️ AC Repair' }, { value: 'carpenter', label: '🪚 Carpenter' },
    { value: 'painter', label: '🎨 Painter' }, { value: 'cleaner', label: '✨ Cleaner' },
    { value: 'mechanic', label: '🔩 Mechanic' }, { value: 'pest-control', label: '🛡️ Pest Control' },
  ];

  useEffect(() => {
    const fetchWorkers = async () => {
      setLoading(true);
      try {
        const params = {};
        if (debouncedQuery) params.q = debouncedQuery;
        if (category) params.category = category;
        if (sort) params.sort = sort;
        if (minRating) params.minRating = minRating;
        if (geoLocation) { params.lat = geoLocation.lat; params.lng = geoLocation.lng; }
        const res = await searchWorkers(params);
        setWorkers(res.data.workers || []);
      } catch (err) { console.error('Search failed:', err); } finally { setLoading(false); }
    };
    fetchWorkers();
  }, [debouncedQuery, category, sort, minRating, geoLocation]);

  const selectStyle = {
    padding: '11px 16px', borderRadius: '12px', border: 'none',
    fontSize: '13px', fontWeight: '700', cursor: 'pointer',
    background: d ? 'rgba(51,65,85,0.5)' : '#ffffff',
    color: d ? '#e2e8f0' : '#334155',
    border: `2px solid ${d ? 'rgba(51,65,85,0.5)' : '#e2e8f0'}`,
    outline: 'none', fontFamily: 'Inter, system-ui, sans-serif',
  };

  return (
    <div style={{ minHeight: '100vh', background: d ? '#0B1120' : '#F8FAFC' }}>
      {/* Search Header */}
      <div style={{
        position: 'sticky', top: '68px', zIndex: 30,
        borderBottom: `1px solid ${d ? 'rgba(51,65,85,0.4)' : 'rgba(226,232,240,0.6)'}`,
        background: d ? 'rgba(11,17,32,0.92)' : 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '16px 24px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{
              flex: '1 1 300px', display: 'flex', alignItems: 'center', gap: '12px',
              padding: '11px 16px', borderRadius: '14px',
              border: `2px solid ${d ? 'rgba(51,65,85,0.5)' : '#e2e8f0'}`,
              background: d ? 'rgba(51,65,85,0.3)' : '#ffffff',
            }}>
              <HiSearch style={{ width: '20px', height: '20px', color: '#6366F1', flexShrink: 0 }} />
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, skill, or service..."
                style={{
                  flex: 1, border: 'none', outline: 'none', background: 'transparent',
                  fontSize: '14px', fontWeight: '500', color: d ? '#ffffff' : '#0f172a',
                  fontFamily: 'Inter, system-ui, sans-serif',
                }} />
              {query && <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <HiX style={{ width: '16px', height: '16px', color: '#94a3b8' }} />
              </button>}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <select value={category} onChange={(e) => setCategory(e.target.value)} style={selectStyle}>
                {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
              <button onClick={() => setShowFilters(!showFilters)} style={{
                ...selectStyle, display: 'flex', alignItems: 'center', gap: '6px',
                ...(showFilters ? {
                  background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
                  color: '#ffffff', border: '2px solid transparent',
                  boxShadow: '0 4px 12px rgba(79,70,229,0.3)',
                } : {}),
              }}>
                <HiAdjustments style={{ width: '16px', height: '16px' }} /> Filters
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                <div style={{ paddingTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ ...selectStyle, fontSize: '12px', padding: '8px 14px' }}>
                    <option value="">Sort By</option>
                    <option value="price-low">Price: Low → High</option>
                    <option value="price-high">Price: High → Low</option>
                    <option value="experience">Most Experienced</option>
                    <option value="newest">Newest</option>
                  </select>
                  <select value={minRating} onChange={(e) => setMinRating(e.target.value)} style={{ ...selectStyle, fontSize: '12px', padding: '8px 14px' }}>
                    <option value="">Min Rating</option>
                    <option value="4">⭐ 4+ Stars</option>
                    <option value="3">⭐ 3+ Stars</option>
                  </select>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Results */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', marginBottom: '28px', color: d ? '#64748b' : '#94a3b8' }}>
          <span style={{ fontWeight: '700' }}>
            {loading ? 'Searching...' : `${workers.length} professional${workers.length !== 1 ? 's' : ''} found`}
          </span>
          {geoLocation && (
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '4px',
              padding: '4px 12px', borderRadius: '100px',
              background: d ? 'rgba(99,102,241,0.1)' : '#EEF2FF',
              color: d ? '#A5B4FC' : '#4F46E5',
              fontSize: '12px', fontWeight: '700',
            }}>
              <HiLocationMarker style={{ width: '14px', height: '14px' }} /> Near you
            </span>
          )}
        </div>

        {loading ? (
          <LoadingSkeleton type="card" count={6} />
        ) : workers.length > 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '20px' }}>
            {workers.map((worker) => <WorkerCard key={worker._id} worker={worker} />)}
          </motion.div>
        ) : (
          <EmptyState title="No workers found" message="Try adjusting your search or filters to find more results" />
        )}
      </div>
    </div>
  );
};

export default Search;
