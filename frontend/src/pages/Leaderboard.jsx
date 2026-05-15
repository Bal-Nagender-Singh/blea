import { useState, useEffect } from 'react';
import axios from 'axios';
import { Trophy, Medal, Award, X, ThumbsUp, Building2, Mic2, Star, Calendar, ChevronDown } from 'lucide-react';

const Leaderboard = () => {
  const [filter, setFilter] = useState('all'); // 'all', 'corporate', 'influencer'
  const [subFilter, setSubFilter] = useState('all');
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNominee, setSelectedNominee] = useState(null);

  const corporateCategories = [
    "Leadership Excellence", "Innovation Award", "CEO of the Year", 
    "Best Workplace Culture", "Excellence in CSR", "Tech Innovator of the Year", 
    "Women in Leadership", "Sustainability Leader"
  ];

  const influencerCategories = [
    "Content Quality", "Audience Engagement", "Best Content Creator", 
    "Social Impact Influencer", "Emerging Influencer", "Lifestyle & Fashion Icon", 
    "Tech & Education", "Fitness & Wellness"
  ];

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const typeQuery = filter === 'all' ? '' : `?type=${filter}`;
      const res = await axios.get(`/api/leaderboard${typeQuery}`);
      
      let data = [];
      if (filter === 'all') {
        const corp = res.data.corporate.map(item => ({ ...item, track: 'Corporate' }));
        const inf = res.data.influencer.map(item => ({ ...item, track: 'Influencer' }));
        data = [...corp, ...inf].sort((a, b) => b.votes - a.votes);
      } else {
        data = res.data.map(item => ({ ...item, track: filter === 'corporate' ? 'Corporate' : 'Influencer' }));
      }
      
      setLeaderboardData(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLeaderboard();
    setSubFilter('all'); // Reset sub-filter when main track changes
    const interval = setInterval(fetchLeaderboard, 10000);
    return () => clearInterval(interval);
  }, [filter]);

  const filteredData = subFilter === 'all' 
    ? leaderboardData 
    : leaderboardData.filter(item => item.category === subFilter);

  const getRankIcon = (index) => {
    if (index === 0) return <Trophy size={24} color="#FFD700" />;
    if (index === 1) return <Medal size={24} color="#C0C0C0" />;
    if (index === 2) return <Award size={24} color="#CD7F32" />;
    return <span style={{ fontWeight: 'bold', fontSize: '1.1rem', width: '24px', display: 'inline-block', textAlign: 'center' }}>{index + 1}</span>;
  };

  return (
    <div style={{ color: 'white', minHeight: '100vh', paddingBottom: '4rem' }}>
      {/* Header Section */}
      <div style={{ textAlign: 'center', marginBottom: '4rem', paddingTop: '1rem' }}>
        <p style={{ color: 'var(--color-secondary)', fontWeight: '600', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
          Live Standings
        </p>
        <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', background: 'linear-gradient(to bottom, #fff, #aaa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Awards <span style={{ color: 'var(--color-secondary)', WebkitTextFillColor: 'initial' }}>Leaderboard</span>
        </h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Real-time ranking of nominees based on verified public votes across all categories.
        </p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* Filter Section */}
        <div style={{ 
          backgroundColor: 'rgba(30, 42, 71, 0.3)', 
          backdropFilter: 'blur(20px)',
          borderRadius: '24px', 
          padding: '2rem',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          marginBottom: '3rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem'
        }}>
          {/* Track Selector */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {['all', 'corporate', 'influencer'].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                style={{
                  padding: '0.75rem 2rem',
                  borderRadius: '100px',
                  border: filter === t ? '1px solid var(--color-secondary)' : '1px solid rgba(255, 255, 255, 0.1)',
                  backgroundColor: filter === t ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                  color: filter === t ? 'var(--color-secondary)' : 'rgba(255, 255, 255, 0.6)',
                  fontWeight: '700',
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
              >
                {t === 'all' ? 'All Tracks' : t === 'corporate' ? 'Corporate' : 'Influencers'}
              </button>
            ))}
          </div>

          {/* Sub-Filter (Category) */}
          {filter !== 'all' && (
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              gap: '1.5rem', 
              borderTop: '1px solid rgba(255, 255, 255, 0.05)', 
              paddingTop: '2rem' 
            }}>
              <span style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.4)', fontWeight: '600', textTransform: 'uppercase' }}>Filter by Award Category:</span>
              <div style={{ position: 'relative', width: '350px' }}>
                <select 
                  value={subFilter} 
                  onChange={(e) => setSubFilter(e.target.value)}
                  style={{ 
                    width: '100%', 
                    height: '52px', 
                    borderRadius: '14px', 
                    backgroundColor: 'rgba(0,0,0,0.2)', 
                    border: '1px solid rgba(212, 175, 55, 0.2)', 
                    color: 'white', 
                    fontSize: '1rem', 
                    padding: '0 1.5rem',
                    appearance: 'none',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <option value="all">All {filter.charAt(0).toUpperCase() + filter.slice(1)} Awards</option>
                  {(filter === 'corporate' ? corporateCategories : influencerCategories).map((cat, i) => (
                    <option key={i} value={cat} style={{ backgroundColor: '#111' }}>{cat}</option>
                  ))}
                </select>
                <ChevronDown size={18} style={{ position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-secondary)', pointerEvents: 'none' }} />
              </div>
            </div>
          )}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '5rem' }}>
            <div className="spinner-border text-secondary" role="status"></div>
            <p style={{ marginTop: '1.5rem', color: 'var(--color-secondary)', fontWeight: '600' }}>Synchronizing Leaderboard...</p>
          </div>
        ) : filteredData.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '5rem', 
            backgroundColor: 'rgba(30, 42, 71, 0.2)', 
            borderRadius: '24px',
            border: '1px dashed rgba(255, 255, 255, 0.1)'
          }}>
            <Building2 size={64} color="rgba(255, 255, 255, 0.1)" style={{ marginBottom: '1.5rem' }} />
            <p style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '1.2rem' }}>No nominees found for this selection.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Podium (Top 3) */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: '2rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              {/* 2nd Place */}
              {filteredData[1] && (
                <div style={{ 
                  width: '280px', 
                  backgroundColor: 'rgba(30, 42, 71, 0.3)', 
                  borderRadius: '24px', 
                  padding: '2rem', 
                  border: '1px solid rgba(192, 192, 192, 0.2)',
                  textAlign: 'center',
                  height: '320px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  position: 'relative'
                }} className="category-card">
                  <div style={{ position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#C0C0C0', color: 'var(--color-primary)', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '1.5rem', border: '4px solid var(--color-background)' }}>2</div>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 1.5rem', border: '3px solid #C0C0C0', overflow: 'hidden' }}>
                    <img src={localStorage.getItem(`profilePic_${filteredData[1].createdBy}`) || "https://ui-avatars.com/api/?name="+filteredData[1].name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
                  </div>
                  <h4 style={{ margin: '0 0 0.5rem', fontSize: '1.2rem' }}>{filteredData[1].name}</h4>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginBottom: '1rem' }}>{filteredData[1].category}</p>
                  <div style={{ color: '#C0C0C0', fontWeight: '800', fontSize: '1.5rem' }}>{filteredData[1].votes} <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>VOTES</span></div>
                </div>
              )}

              {/* 1st Place */}
              {filteredData[0] && (
                <div style={{ 
                  width: '320px', 
                  backgroundColor: 'rgba(212, 175, 55, 0.08)', 
                  borderRadius: '24px', 
                  padding: '2.5rem', 
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  textAlign: 'center',
                  height: '380px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  position: 'relative',
                  boxShadow: '0 0 40px rgba(212, 175, 55, 0.1)'
                }} className="category-card">
                  <div style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'var(--color-secondary)', color: 'var(--color-primary)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '2rem', border: '4px solid var(--color-background)', boxShadow: '0 0 20px var(--color-secondary)' }}>1</div>
                  <div style={{ width: '100px', height: '100px', borderRadius: '50%', margin: '0 auto 1.5rem', border: '4px solid var(--color-secondary)', overflow: 'hidden', boxShadow: '0 0 20px rgba(212, 175, 55, 0.2)' }}>
                    <img src={localStorage.getItem(`profilePic_${filteredData[0].createdBy}`) || "https://ui-avatars.com/api/?name="+filteredData[0].name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
                  </div>
                  <Trophy size={32} color="var(--color-secondary)" style={{ margin: '0 auto 1rem' }} />
                  <h4 style={{ margin: '0 0 0.5rem', fontSize: '1.4rem', color: 'var(--color-secondary)' }}>{filteredData[0].name}</h4>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', marginBottom: '1rem' }}>{filteredData[0].category}</p>
                  <div style={{ color: 'var(--color-secondary)', fontWeight: '800', fontSize: '2rem' }}>{filteredData[0].votes} <span style={{ fontSize: '0.9rem', opacity: 0.6 }}>VOTES</span></div>
                </div>
              )}

              {/* 3rd Place */}
              {filteredData[2] && (
                <div style={{ 
                  width: '280px', 
                  backgroundColor: 'rgba(30, 42, 71, 0.3)', 
                  borderRadius: '24px', 
                  padding: '2rem', 
                  border: '1px solid rgba(205, 127, 50, 0.2)',
                  textAlign: 'center',
                  height: '280px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  position: 'relative'
                }} className="category-card">
                  <div style={{ position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#CD7F32', color: 'var(--color-primary)', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '1.5rem', border: '4px solid var(--color-background)' }}>3</div>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 1.5rem', border: '3px solid #CD7F32', overflow: 'hidden' }}>
                    <img src={localStorage.getItem(`profilePic_${filteredData[2].createdBy}`) || "https://ui-avatars.com/api/?name="+filteredData[2].name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
                  </div>
                  <h4 style={{ margin: '0 0 0.5rem', fontSize: '1.2rem' }}>{filteredData[2].name}</h4>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginBottom: '1rem' }}>{filteredData[2].category}</p>
                  <div style={{ color: '#CD7F32', fontWeight: '800', fontSize: '1.5rem' }}>{filteredData[2].votes} <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>VOTES</span></div>
                </div>
              )}
            </div>

            {/* List Table */}
            <div style={{ 
              backgroundColor: 'rgba(30, 42, 71, 0.3)', 
              backdropFilter: 'blur(20px)',
              borderRadius: '28px', 
              padding: '2.5rem',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              overflowX: 'auto'
            }}>
              <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 12px', textAlign: 'left' }}>
                <thead>
                  <tr style={{ color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
                    <th style={{ padding: '0 1.5rem' }}>Rank</th>
                    <th style={{ padding: '0 1.5rem' }}>Nominee</th>
                    <th style={{ padding: '0 1.5rem' }}>Category</th>
                    <th style={{ padding: '0 1.5rem', textAlign: 'center' }}>Total Votes</th>
                    <th style={{ padding: '0 1.5rem', textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item, index) => (
                    <tr key={item._id} style={{ 
                      backgroundColor: index < 3 ? 'rgba(212, 175, 55, 0.05)' : 'rgba(0, 0, 0, 0.2)',
                      borderRadius: '16px',
                      transition: 'transform 0.3s ease',
                      cursor: 'default'
                    }} className="leaderboard-row">
                      <td style={{ padding: '1.25rem 1.5rem', borderTopLeftRadius: '16px', borderBottomLeftRadius: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <span style={{ 
                            fontSize: index < 3 ? '1.2rem' : '1rem', 
                            fontWeight: '800',
                            color: index === 0 ? 'var(--color-secondary)' : index === 1 ? '#C0C0C0' : index === 2 ? '#CD7F32' : 'rgba(255,255,255,0.2)'
                          }}>
                            {index + 1}
                          </span>
                          {index < 3 && getRankIcon(index)}
                        </div>
                      </td>
                      <td style={{ padding: '1.25rem 1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <div style={{ width: '44px', height: '44px', borderRadius: '50%', overflow: 'hidden', border: index < 3 ? '2px solid var(--color-secondary)' : '1px solid rgba(255,255,255,0.1)' }}>
                            <img src={localStorage.getItem(`profilePic_${item.createdBy}`) || "https://ui-avatars.com/api/?name="+item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
                          </div>
                          <div>
                            <div style={{ fontWeight: '700', fontSize: '1rem', color: index < 3 ? 'white' : 'rgba(255,255,255,0.8)' }}>{item.name}</div>
                            <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>{item.company || item.platform}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '1.25rem 1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--color-secondary)', textTransform: 'uppercase' }}>{item.track}</span>
                          <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>{item.category}</span>
                        </div>
                      </td>
                      <td style={{ padding: '1.25rem 1.5rem', textAlign: 'center' }}>
                        <div style={{ 
                          fontSize: '1.25rem', 
                          fontWeight: '800', 
                          color: index < 3 ? 'var(--color-secondary)' : 'white'
                        }}>
                          {item.votes.toLocaleString()}
                        </div>
                      </td>
                      <td style={{ padding: '1.25rem 1.5rem', textAlign: 'right', borderTopRightRadius: '16px', borderBottomRightRadius: '16px' }}>
                        <button
                          className="btn btn-outline"
                          style={{ 
                            padding: '0.5rem 1.25rem', 
                            fontSize: '0.85rem', 
                            borderRadius: '10px',
                            borderColor: index < 3 ? 'var(--color-secondary)' : 'rgba(255,255,255,0.1)',
                            color: index < 3 ? 'var(--color-secondary)' : 'white'
                          }}
                          onClick={() => setSelectedNominee(item)}
                        >Details</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      {/* ── Profile Modal ── */}
      {selectedNominee && (
        <div
          onClick={() => setSelectedNominee(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 2000,
            backgroundColor: 'rgba(0,0,0,0.65)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '1rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--color-primary)',
              border: '1px solid rgba(212,175,55,0.3)',
              borderRadius: '16px',
              width: '100%', maxWidth: '520px',
              boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
              overflow: 'hidden'
            }}
          >
            {/* Gold top bar */}
            <div style={{ height: '5px', background: 'linear-gradient(90deg, var(--color-secondary), #b8942b)' }} />

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '1.5rem 1.5rem 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {/* Avatar */}
                <div style={{
                  width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0,
                  border: '3px solid var(--color-secondary)',
                  backgroundColor: 'rgba(212,175,55,0.1)',
                  display: 'flex', justifyContent: 'center', alignItems: 'center'
                }}>
                  {localStorage.getItem(`profilePic_${selectedNominee.createdBy}`) ? (
                    <img
                      src={localStorage.getItem(`profilePic_${selectedNominee.createdBy}`)}
                      alt={selectedNominee.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <span style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--color-secondary)' }}>
                      {selectedNominee.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <div>
                  <h3 style={{ margin: 0, color: 'var(--color-secondary)', fontSize: '1.3rem' }}>{selectedNominee.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.3rem' }}>
                    {selectedNominee.category === 'Corporate'
                      ? <Building2 size={14} color="var(--color-text-muted)" />
                      : <Mic2 size={14} color="var(--color-text-muted)" />}
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                      {selectedNominee.company || selectedNominee.platform || selectedNominee.category}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedNominee(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: '0.25rem' }}
              ><X size={22} /></button>
            </div>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: '1rem', padding: '1.25rem 1.5rem', flexWrap: 'wrap' }}>
              <div style={{
                flex: 1, minWidth: '120px', padding: '0.75rem 1rem',
                backgroundColor: 'rgba(212,175,55,0.08)', borderRadius: '10px',
                border: '1px solid rgba(212,175,55,0.2)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem'
              }}>
                <ThumbsUp size={18} color="var(--color-secondary)" />
                <span style={{ fontWeight: '700', fontSize: '1.4rem', color: 'var(--color-secondary)' }}>{selectedNominee.votes ?? 0}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Votes</span>
              </div>
              <div style={{
                flex: 1, minWidth: '120px', padding: '0.75rem 1rem',
                backgroundColor: 'rgba(212,175,55,0.08)', borderRadius: '10px',
                border: '1px solid rgba(212,175,55,0.2)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem'
              }}>
                {selectedNominee.track === 'Corporate'
                  ? <Building2 size={18} color="var(--color-secondary)" />
                  : <Mic2 size={18} color="var(--color-secondary)" />}
                <span style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--color-secondary)', textAlign: 'center' }}>{selectedNominee.category || selectedNominee.track}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Category</span>
              </div>
              {selectedNominee.followers && (
                <div style={{
                  flex: 1, minWidth: '120px', padding: '0.75rem 1rem',
                  backgroundColor: 'rgba(212,175,55,0.08)', borderRadius: '10px',
                  border: '1px solid rgba(212,175,55,0.2)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem'
                }}>
                  <Star size={18} color="var(--color-secondary)" />
                  <span style={{ fontWeight: '700', fontSize: '1rem', color: 'var(--color-secondary)' }}>{Number(selectedNominee.followers).toLocaleString()}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Followers</span>
                </div>
              )}
            </div>

            {/* Details */}
            <div style={{ padding: '0 1.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {selectedNominee.company && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', minWidth: '90px' }}>Company</span>
                  <span style={{ fontWeight: '600', fontSize: '0.95rem' }}>{selectedNominee.company}</span>
                </div>
              )}
              {selectedNominee.platform && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', minWidth: '90px' }}>Platform</span>
                  <span style={{ fontWeight: '600', fontSize: '0.95rem' }}>{selectedNominee.platform}</span>
                </div>
              )}
              {selectedNominee.experience && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', minWidth: '90px' }}>Experience</span>
                  <span style={{ fontWeight: '600', fontSize: '0.95rem' }}>{selectedNominee.experience}</span>
                </div>
              )}
              {selectedNominee.linkedin && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', minWidth: '90px' }}>LinkedIn</span>
                  <a href={selectedNominee.linkedin} target="_blank" rel="noopener noreferrer" style={{ fontWeight: '600', fontSize: '0.95rem', color: 'var(--color-secondary)', textDecoration: 'none' }}>View Profile</a>
                </div>
              )}
              {selectedNominee.socialLinks && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', minWidth: '90px' }}>Social Links</span>
                  <span style={{ fontWeight: '600', fontSize: '0.95rem' }}>{selectedNominee.socialLinks}</span>
                </div>
              )}
              {selectedNominee.achievements && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>Achievements</span>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#eee', backgroundColor: 'rgba(255,255,255,0.05)', padding: '0.75rem', borderRadius: '8px' }}>{selectedNominee.achievements}</p>
                </div>
              )}
              {selectedNominee.createdAt && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>
                  <Calendar size={13} />
                  <span>Nominated on {new Date(selectedNominee.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              )}
              {selectedNominee.description && (
                <div style={{ marginTop: '0.5rem', padding: '1rem', backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: '1.7', color: '#ccc' }}>{selectedNominee.description}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
