import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Upload, Check, Camera } from 'lucide-react';
import axios from 'axios';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [profilePic, setProfilePic] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user) return;
    
    const fetchPic = async () => {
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
        console.error('Error fetching pic:', err);
      }
    };
    
    fetchPic();
  }, [user]);

  if (!user) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Please log in.</div>;

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setMessage('File size must be less than 2MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result;
        setProfilePic(base64String);
        localStorage.setItem(`profilePic_${user.id}`, base64String);
        
        // Sync with backend
        try {
          await axios.put('/api/profile/pic', { profilePic: base64String });
          // Dispatch custom event to update navbar instantly without reload
          window.dispatchEvent(new Event('profilePicUpdated'));
          setMessage('Profile picture updated successfully!');
        } catch (err) {
          setMessage('Saved locally, but error syncing with server.');
        }
        
        setTimeout(() => setMessage(''), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>My Profile</h2>
      
      {message && (
        <div style={{ 
          backgroundColor: message.includes('success') ? 'rgba(40, 167, 69, 0.2)' : 'rgba(220, 53, 69, 0.2)', 
          color: message.includes('success') ? 'var(--color-success)' : 'var(--color-danger)', 
          padding: '1rem', borderRadius: '8px', marginBottom: '2rem', textAlign: 'center',
          border: `1px solid ${message.includes('success') ? 'var(--color-success)' : 'var(--color-danger)'}`
        }}>
          {message}
        </div>
      )}

      <div className="card card-dark" style={{ textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: '2rem' }}>
          <div style={{ 
            width: '150px', 
            height: '150px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--color-primary)', 
            border: '4px solid var(--color-secondary)',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            overflow: 'hidden',
            margin: '0 auto'
          }}>
            {profilePic ? (
              <img src={profilePic} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <User size={64} color="var(--color-secondary)" />
            )}
          </div>
          
          <label 
            htmlFor="profile-upload" 
            style={{ 
              position: 'absolute', 
              bottom: '5px', 
              right: '5px', 
              backgroundColor: 'var(--color-secondary)', 
              color: 'var(--color-primary)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
              transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Camera size={20} />
            <input 
              id="profile-upload" 
              type="file" 
              accept="image/*" 
              style={{ display: 'none' }} 
              onChange={handleImageChange} 
            />
          </label>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', textAlign: 'left' }}>
          <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Full Name</span>
            <span style={{ fontSize: '1.2rem', fontWeight: '600' }}>{user.name}</span>
          </div>
          
          <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Email Address</span>
            <span style={{ fontSize: '1.2rem', fontWeight: '600' }}>{user.email || 'user@example.com'}</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Account Role</span>
            <span style={{ 
              display: 'inline-block',
              padding: '0.3rem 0.8rem',
              backgroundColor: 'rgba(212, 175, 55, 0.1)',
              color: 'var(--color-secondary)',
              borderRadius: '20px',
              fontSize: '0.9rem',
              fontWeight: '600',
              textTransform: 'uppercase',
              width: 'max-content'
            }}>
              {user.role}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
