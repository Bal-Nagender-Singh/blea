import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { ThumbsUp, Building2, Mic2, XCircle, Search, Award, Share2 } from 'lucide-react';

const PublicVoting = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('corporate');
  const [nominees, setNominees] = useState({ corporate: [], influencer: [] });
  const [myVote, setMyVote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [subFilter, setSubFilter] = useState('all');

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

  const fetchNominees = async () => {
    try {
      const res = await axios.get('/api/nominees');
      setNominees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMyVote = async () => {
    if (!user) return;
    try {
      const res = await axios.get('/api/vote/my-vote');
      setMyVote(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await Promise.all([fetchNominees(), fetchMyVote()]);
      setLoading(false);
    };
    init();

    const interval = setInterval(() => {
      fetchNominees();
      fetchMyVote();
    }, 10000);
    return () => clearInterval(interval);
  }, [user]);

  useEffect(() => {
    setSubFilter('all');
  }, [activeTab]);

  const handleShare = (nom) => {
    const id = nom._id.slice(-8).toUpperCase();
    const shareText = `This is my name ${nom.name} and this is my nomination id #${id}, vote for this! \n\nVote here: ${window.location.origin}/public`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Bharat Leadership Excellence Awards',
        text: shareText,
        url: `${window.location.origin}/public`
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(shareText);
      setMessage('Share info copied to clipboard! Share it with your network.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleVote = async (id, type) => {
    if (!user) {
      setMessage('You must be logged in to vote.');
      return;
    }
    try {
      const res = await axios.post('/api/vote', { nomineeId: id, type });
      setMessage(res.data);
      fetchNominees();
      fetchMyVote();
    } catch (err) {
      setMessage(err.response?.data || 'Error recording vote.');
    }
  };

  const handleRemoveVote = async () => {
    try {
      await axios.delete('/api/vote/remove');
      setMessage('Vote removed successfully.');
      setMyVote(null);
      fetchNominees();
    } catch (err) {
      setMessage('Error removing vote.');
    }
  };

  const currentNominees = nominees[activeTab] || [];
  
  const filteredNominees = currentNominees.filter(nom => {
    const matchesSearch = nom.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         nom._id.slice(-8).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = subFilter === 'all' || nom.category === subFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2>Meet the Nominees & Vote!</h2>
        <p style={{ color: 'var(--color-text-muted)' }}>Cast your vote for the most deserving candidates.</p>
      </div>

      {message && (
        <div style={{ 
          backgroundColor: message.includes('success') ? 'rgba(40, 167, 69, 0.2)' : 'rgba(220, 53, 69, 0.2)', 
          color: message.includes('success') ? 'var(--color-success)' : 'var(--color-danger)', 
          padding: '1rem', borderRadius: '8px', marginBottom: '2rem', textAlign: 'center',
          border: `1px solid ${message.includes('success') ? 'var(--color-success)' : 'var(--color-danger)'}`
        }}>{message}</div>
      )}

      {/* ── CURRENT VOTE SECTION (TOP) ── */}
      {myVote && (
        <div className="card" style={{ 
          backgroundColor: 'rgba(212, 175, 55, 0.1)', 
          border: '2px solid var(--color-secondary)', 
          marginBottom: '3rem',
          animation: 'fadeIn 0.5s ease-out'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <Award size={24} color="var(--color-secondary)" />
            <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--color-secondary)' }}>You Have Voted For:</h3>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--color-secondary)' }}>
                {localStorage.getItem(`profilePic_${myVote.createdBy}`) ? (
                  <img src={localStorage.getItem(`profilePic_${myVote.createdBy}`)} alt={myVote.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-primary)', color: 'var(--color-secondary)', fontSize: '1.5rem', fontWeight: 'bold' }}>{myVote.name.charAt(0)}</div>
                )}
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '1.3rem' }}>{myVote.name}</h4>
                <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                  {myVote.track === 'corporate' ? myVote.company : `${myVote.platform || 'Influencer'}`}
                </p>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-secondary)', marginTop: '0.2rem', fontWeight: 'bold' }}>
                  ID: #{myVote._id.slice(-8).toUpperCase()}
                </div>
              </div>
            </div>
            
            <button 
              className="btn btn-danger" 
              onClick={handleRemoveVote}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.2rem' }}
            >
              <XCircle size={18} /> Remove My Vote
            </button>
          </div>
        </div>
      )}

      {/* ── SEARCH & FILTER ── */}
      <div style={{ maxWidth: '600px', margin: '0 auto 2.5rem' }}>
        <div style={{ position: 'relative' }}>
          <Search size={20} style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search by Nominee Name or Nomination ID (last 8 digits)..." 
            className="form-control"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '0.9rem 1.2rem 0.9rem 3.2rem', borderRadius: '30px', border: '2px solid rgba(212, 175, 55, 0.3)', backgroundColor: 'rgba(255,255,255,0.05)', color: 'white', width: '100%' }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', gap: '1rem' }}>
        <button 
          className={`btn ${activeTab === 'corporate' ? 'btn-gold' : 'btn-outline'}`}
          onClick={() => setActiveTab('corporate')}
          style={{ minWidth: '150px' }}
        >
          <Building2 size={18} style={{ marginRight: '0.5rem' }} /> Corporate
        </button>
        <button 
          className={`btn ${activeTab === 'influencer' ? 'btn-gold' : 'btn-outline'}`}
          onClick={() => setActiveTab('influencer')}
          style={{ minWidth: '150px' }}
        >
          <Mic2 size={18} style={{ marginRight: '0.5rem' }} /> Influencer
        </button>
      </div>

      {/* Sub-category Filter Buttons */}
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center', 
        gap: '0.5rem', 
        marginBottom: '3rem', 
        padding: '0 1rem',
        maxWidth: '1000px',
        margin: '0 auto 3rem'
      }}>
        <button 
          onClick={() => setSubFilter('all')}
          style={{
            padding: '0.4rem 1rem',
            borderRadius: '20px',
            fontSize: '0.85rem',
            cursor: 'pointer',
            backgroundColor: subFilter === 'all' ? 'var(--color-secondary)' : 'transparent',
            color: subFilter === 'all' ? 'var(--color-primary)' : 'var(--color-text-muted)',
            border: `1px solid ${subFilter === 'all' ? 'var(--color-secondary)' : 'rgba(255,255,255,0.2)'}`,
            transition: 'all 0.2s ease'
          }}
        >
          All Categories
        </button>
        {(activeTab === 'corporate' ? corporateCategories : influencerCategories).map((cat, i) => (
          <button 
            key={i}
            onClick={() => setSubFilter(cat)}
            style={{
              padding: '0.4rem 1rem',
              borderRadius: '20px',
              fontSize: '0.85rem',
              cursor: 'pointer',
              backgroundColor: subFilter === cat ? 'var(--color-secondary)' : 'rgba(255,255,255,0.05)',
              color: subFilter === cat ? 'var(--color-primary)' : 'var(--color-text-light)',
              border: `1px solid ${subFilter === cat ? 'var(--color-secondary)' : 'transparent'}`,
              transition: 'all 0.2s ease'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>Loading nominees...</div>
      ) : filteredNominees.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>No nominees found matching your search.</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {filteredNominees.map(nom => (
            <div key={nom._id} className="card card-dark" style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              position: 'relative', 
              overflow: 'hidden',
              border: myVote?.nomineeId === nom._id ? '2px solid var(--color-secondary)' : '1px solid rgba(255,255,255,0.1)'
            }}>
              {myVote?.nomineeId === nom._id && (
                <div style={{ position: 'absolute', top: 0, left: 0, backgroundColor: 'var(--color-secondary)', color: 'var(--color-primary)', padding: '0.2rem 0.8rem', fontSize: '0.7rem', fontWeight: 'bold', borderBottomRightRadius: '8px' }}>
                  MY VOTE
                </div>
              )}
              <div style={{ position: 'absolute', top: '10px', right: '15px', fontSize: '0.75rem', color: 'var(--color-secondary)', fontWeight: 'bold' }}>
                ID: #{nom._id.slice(-8).toUpperCase()}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem', marginTop: myVote?.nomineeId === nom._id ? '1rem' : '0' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', overflow: 'hidden', backgroundColor: 'var(--color-secondary)', display: 'flex', justifyContent: 'center', alignItems: 'center', marginRight: '1rem', color: 'var(--color-primary)', fontWeight: 'bold', fontSize: '1.5rem' }}>
                  {localStorage.getItem(`profilePic_${nom.createdBy}`) ? (
                    <img src={localStorage.getItem(`profilePic_${nom.createdBy}`)} alt={nom.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    nom.name.charAt(0)
                  )}
                </div>
                <div>
                  <h4 style={{ margin: 0, color: 'var(--color-secondary)' }}>{nom.name}</h4>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    {activeTab === 'corporate' ? nom.company : `${nom.platform} (${nom.followers})`}
                  </div>
                  {nom.category && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-secondary)', opacity: 0.8, marginTop: '0.2rem', fontWeight: '600' }}>
                      {nom.category}
                    </div>
                  )}
                </div>
              </div>
              
              <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem', flex: 1, color: '#ddd', lineHeight: '1.6' }}>
                {nom.description.length > 150 ? nom.description.slice(0, 150) + '...' : nom.description}
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-secondary)' }}>{nom.votes} Votes</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    className="btn btn-outline"
                    style={{ padding: '0.4rem 0.8rem', border: '1px solid var(--color-secondary)', color: 'var(--color-secondary)' }}
                    onClick={() => handleShare(nom)}
                    title="Share this nominee"
                  >
                    <Share2 size={16} />
                  </button>
                  <button 
                    className={`btn ${myVote?.nomineeId === nom._id ? 'btn-gold' : 'btn-outline'}`}
                    style={{ padding: '0.4rem 1rem' }} 
                    onClick={() => handleVote(nom._id, activeTab)}
                    disabled={myVote?.nomineeId === nom._id}
                  >
                    <ThumbsUp size={16} style={{ marginRight: '0.4rem' }} /> 
                    {myVote?.nomineeId === nom._id ? 'Voted' : (myVote ? 'Switch Vote' : 'Vote Now')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PublicVoting;
