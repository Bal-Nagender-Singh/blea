import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Trophy, LogOut, User } from 'lucide-react';
import axios from 'axios';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [profilePic, setProfilePic] = useState(null);
  const [hasApplied, setHasApplied] = useState(false);

  const fetchStatus = async () => {
    if (!user) return;
    try {
      const res = await axios.get('/api/profile/my-nomination');
      if (res.data.corporate || res.data.influencer) {
        setHasApplied(true);
      } else {
        setHasApplied(false);
      }
    } catch (err) {
      console.error('Error fetching status in navbar:', err);
    }
  };

  const fetchProfilePic = async () => {
    if (!user) return;
    
    // Show cached pic first
    const cached = localStorage.getItem(`profilePic_${user.id}`);
    if (cached) setProfilePic(cached);

    // Sync with DB
    try {
      const res = await axios.get(`/api/profile/pic/${user.id}`);
      if (res.data.profilePic) {
        setProfilePic(res.data.profilePic);
        localStorage.setItem(`profilePic_${user.id}`, res.data.profilePic);
      }
    } catch (err) {
      console.error('Error fetching pic in navbar:', err);
    }
  };

  useEffect(() => {
    fetchProfilePic();
    fetchStatus();
    // Listen for custom event from Profile page or Dashboard
    window.addEventListener('profilePicUpdated', fetchProfilePic);
    window.addEventListener('applicationStatusUpdated', fetchStatus);
    return () => {
      window.removeEventListener('profilePicUpdated', fetchProfilePic);
      window.removeEventListener('applicationStatusUpdated', fetchStatus);
    };
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backgroundColor: 'rgba(10, 20, 38, 0.85)',
      backdropFilter: 'blur(10px)',
      padding: '0.75rem 0',
      borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
      boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <Trophy size={28} color="var(--color-secondary)" />
          <span style={{ fontSize: '1.4rem', fontWeight: '800', color: 'white', letterSpacing: '2px' }}>BLEA</span>
        </Link>

        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          {/* Main Navigation Links */}
          <div style={{ display: 'flex', gap: '1.25rem', marginRight: '1rem' }}>
            {['Home', 'Categories', 'Jury', 'Contact'].map(link => (
              <a 
                key={link}
                href={link === 'Home' ? '/' : `/#${link.toLowerCase()}`} 
                style={{ color: 'rgba(255,255,255,0.7)', fontWeight: '500', fontSize: '0.85rem', textDecoration: 'none', transition: '0.3s' }}
                onMouseOver={(e) => e.target.style.color = 'var(--color-secondary)'}
                onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}
              >{link}</a>
            ))}
          </div>
          
          <div style={{ height: '24px', width: '1px', backgroundColor: 'rgba(255,255,255,0.1)' }}></div>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', padding: '0.3rem 0.6rem', borderRadius: '30px', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
                {user?.role === 'admin' && (
                  <Link to="/leaderboard" style={{ 
                    color: 'var(--color-secondary)', 
                    textDecoration: 'none', 
                    fontSize: '0.8rem', 
                    fontWeight: '600',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '20px',
                    transition: '0.3s'
                  }}
                  onMouseOver={(e) => { e.target.style.backgroundColor = 'rgba(212, 175, 55, 0.1)'; }}
                  onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; }}
                  >Leaderboard</Link>
                )}
                
                <Link to="/public" style={{ 
                  color: 'white', 
                  backgroundColor: 'transparent',
                  border: '1px solid var(--color-secondary)',
                  textDecoration: 'none', 
                  fontSize: '0.8rem', 
                  fontWeight: '600',
                  padding: '0.4rem 0.8rem',
                  borderRadius: '20px',
                  transition: '0.3s'
                }}
                onMouseOver={(e) => { e.target.style.backgroundColor = 'var(--color-secondary)'; e.target.style.color = 'var(--color-primary)'; }}
                onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'white'; }}
                >Vote Now</Link>
                
                {hasApplied ? (
                  <Link to="/dashboard" style={{ 
                    color: 'var(--color-primary)', 
                    backgroundColor: 'var(--color-secondary)',
                    border: '1px solid var(--color-secondary)',
                    textDecoration: 'none', 
                    fontSize: '0.8rem', 
                    fontWeight: '700',
                    padding: '0.4rem 1rem',
                    borderRadius: '20px',
                    transition: '0.3s',
                    boxShadow: '0 0 15px rgba(212, 175, 55, 0.3)'
                  }}
                  onMouseOver={(e) => { e.target.style.transform = 'scale(1.05)'; e.target.style.boxShadow = '0 0 20px rgba(212, 175, 55, 0.5)'; }}
                  onMouseOut={(e) => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.3)'; }}
                  >Dashboard</Link>
                ) : (
                  <Link to="/dashboard" style={{ 
                    color: 'var(--color-primary)', 
                    backgroundColor: 'var(--color-secondary)',
                    border: '1px solid var(--color-secondary)',
                    textDecoration: 'none', 
                    fontSize: '0.8rem', 
                    fontWeight: '700',
                    padding: '0.4rem 1rem',
                    borderRadius: '20px',
                    transition: '0.3s',
                    boxShadow: '0 0 15px rgba(212, 175, 55, 0.3)'
                  }}
                  onMouseOver={(e) => { e.target.style.transform = 'scale(1.05)'; e.target.style.boxShadow = '0 0 20px rgba(212, 175, 55, 0.5)'; }}
                  onMouseOut={(e) => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.3)'; }}
                  >Apply Now</Link>
                )}
              </div>
              
              <div style={{ position: 'relative', marginLeft: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--color-secondary)', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#111' }}>
                    {profilePic ? (
                      <img src={profilePic} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <User size={16} color="var(--color-secondary)" />
                    )}
                  </div>
                  <span style={{ color: 'white', fontWeight: '600', fontSize: '0.9rem' }}>{user.name.split(' ')[0]}</span>
                </Link>
                <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', transition: '0.3s' }} onMouseOver={(e) => e.target.style.color = 'var(--color-danger)'} onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}>
                  <LogOut size={18} />
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <Link to="/login" style={{ color: 'white', fontWeight: '500', fontSize: '0.9rem', textDecoration: 'none' }}>Login</Link>
              <Link to="/dashboard" className="btn btn-gold" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>Apply Now</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
