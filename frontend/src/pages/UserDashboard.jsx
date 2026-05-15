import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Building2, Mic2, X, CheckCircle, Clock, ChevronRight, ChevronLeft, Share2 } from 'lucide-react';

const UserDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeForm, setActiveForm] = useState(null); // 'corporate' or 'influencer'
  const [currentStage, setCurrentStage] = useState(1);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState('');
  
  // New state for application status
  const [applicationData, setApplicationData] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleShare = () => {
    if (!applicationData || applicationData.status !== 'Approved') return;
    
    const id = applicationData.id.slice(-8).toUpperCase();
    const shareText = `This is my name ${applicationData.name} and this is my nomination id #${id}, vote for this! \n\nVote here: ${window.location.origin}/public`;
    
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

  useEffect(() => {
    const checkApplicationStatus = async () => {
      if (!user) return;
      try {
        setLoading(true);
        // Fetch user's specific nomination to check status (including pending/rejected)
        const res = await axios.get('/api/profile/my-nomination');
        const { corporate, influencer } = res.data;
        const myNom = corporate || influencer;
        
        if (myNom) {
          setApplicationData({
            id: myNom._id,
            status: myNom.approved ? 'Approved' : (myNom.currentStage === 2 ? 'Pending' : 'Stage 1 Completed'),
            type: corporate ? 'Corporate' : 'Influencer',
            name: myNom.name,
            category: myNom.category,
            votes: myNom.votes || 0,
            description: myNom.description
          });
          // Update local storage to sync with server
          localStorage.setItem(`applied_${user.id}`, JSON.stringify({
            status: myNom.approved ? 'Approved' : (myNom.currentStage === 2 ? 'Pending' : 'Stage 1 Completed'),
            type: corporate ? 'Corporate' : 'Influencer',
            name: myNom.name,
            date: myNom.updatedAt
          }));
        } else {
          // No nomination found on server - clear local status so user can re-apply
          localStorage.removeItem(`applied_${user.id}`);
          setApplicationData(null);
        }
      } catch (err) {
        console.error('Error fetching application status:', err);
      } finally {
        setLoading(false);
      }
    };
    
    checkApplicationStatus();
  }, [user]);

  useEffect(() => {
    // Check if stage 2 is requested via URL
    const params = new URLSearchParams(window.location.search);
    if (params.get('stage') === '2') {
      setCurrentStage(2);
      // Auto-set the active form if we can find pending data
      const checkPending = async () => {
        try {
          const res = await axios.get('/api/profile/my-nomination');
          const myCorp = res.data.corporate;
          const myInf = res.data.influencer;
          
          if (myCorp && !myCorp.approved) {
            setActiveForm('corporate');
            setFormData(myCorp);
          } else if (myInf && !myInf.approved) {
            setActiveForm('influencer');
            setFormData(myInf);
          }
        } catch (err) {
          console.error('Error fetching pending nomination:', err);
        }
      };
      checkPending();
    }
  }, [user]);

  if (!user) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Please log in to view the dashboard.</div>;

  const handleApplyClick = (type) => {
    setActiveForm(type);
    setFormData({});
    setCurrentStage(1);
    setMessage('');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStage = async (e) => {
    e.preventDefault();
    try {
      const endpoint = activeForm === 'corporate' ? '/api/apply/corporate' : '/api/apply/influencer';
      await axios.post(endpoint, {
        ...formData,
        stage: 1
      });
      
      // Instead of going to stage 2, we close the form and show instructions
      setActiveForm(null);
      setCurrentStage(1);
      setMessage('Stage 1 completed! We have sent a link to your email to complete Stage 2. Please check your inbox (and spam) to continue.');
      
      // Update local status to prevent re-applying Stage 1 immediately
      const newApp = {
        status: 'Stage 1 Completed',
        type: activeForm === 'corporate' ? 'Corporate' : 'Influencer',
        name: formData.name,
        date: new Date().toISOString()
      };
      localStorage.setItem(`applied_${user.id}`, JSON.stringify(newApp));
      setApplicationData(newApp);

    } catch (err) {
      setMessage('Error saving Stage 1. Please try again.');
    }
  };

  const prevStage = () => {
    setCurrentStage(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (activeForm === 'corporate') {
        await axios.post('/api/apply/corporate', {
          ...formData,
          stage: 2
        });
      } else {
        await axios.post('/api/apply/influencer', {
          ...formData,
          followers: Number(formData.followers),
          stage: 2
        });
      }
      
      const newApp = {
        status: 'Pending',
        type: activeForm === 'corporate' ? 'Corporate' : 'Influencer',
        name: formData.name,
        category: formData.category,
        date: new Date().toISOString()
      };
      
      localStorage.setItem(`applied_${user.id}`, JSON.stringify(newApp));
      setApplicationData(newApp);
      
      setMessage('Application submitted successfully! It is pending admin review. You have received a confirmation email.');
      setActiveForm(null);
      setCurrentStage(1);
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname);
    } catch (err) {
      setMessage('Error submitting application. Please try again.');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '3rem' }}>Loading dashboard...</div>;
  }

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Dashboard <span style={{ color: 'var(--color-secondary)', fontWeight: 'normal', fontSize: '1.2rem' }}>Welcome, {user.name}</span></h2>
      
      {message && <div style={{ backgroundColor: 'rgba(40, 167, 69, 0.2)', color: 'var(--color-success)', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid var(--color-success)' }}>{message}</div>}

      {/* Show Application Card ONLY if no form is active */}
      {applicationData && !activeForm ? (
        // DASHBOARD FOR APPLIED USERS
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'var(--color-primary)', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
          {/* ... existing card content ... */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            {applicationData.status === 'Approved' ? (
              <CheckCircle size={64} color="var(--color-success)" style={{ marginBottom: '1rem' }} />
            ) : (
              <Clock size={64} color="var(--color-secondary)" style={{ marginBottom: '1rem' }} />
            )}
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Application Status</h3>
            <div style={{ 
              display: 'inline-block', 
              padding: '0.5rem 1rem', 
              borderRadius: '20px', 
              backgroundColor: 
                applicationData.status === 'Approved' ? 'rgba(40, 167, 69, 0.2)' : 
                applicationData.status === 'Stage 1 Completed' ? 'rgba(0, 123, 255, 0.2)' : 
                'rgba(212, 175, 55, 0.2)',
              color: 
                applicationData.status === 'Approved' ? 'var(--color-success)' : 
                applicationData.status === 'Stage 1 Completed' ? '#007bff' : 
                'var(--color-secondary)',
              fontWeight: 'bold',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              fontSize: '0.9rem'
            }}>
              {applicationData.status}
            </div>
          </div>
          
          <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            {applicationData.id && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Nomination ID:</span>
                <span style={{ fontWeight: 'bold', color: 'var(--color-secondary)' }}>#{applicationData.id.slice(-8).toUpperCase()}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>Nominee Name:</span>
              <span style={{ fontWeight: '600' }}>{applicationData.name}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>Category Track:</span>
              <span style={{ fontWeight: '600' }}>{applicationData.type}</span>
            </div>
            {applicationData.category && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Award Category:</span>
                <span style={{ fontWeight: '600', color: 'var(--color-secondary)' }}>{applicationData.category}</span>
              </div>
            )}
            
            {applicationData.status === 'Approved' && (
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Total Votes Received:</span>
                <span style={{ fontWeight: 'bold', color: 'var(--color-secondary)', fontSize: '1.2rem' }}>{applicationData.votes}</span>
              </div>
            )}
          </div>
          
          {applicationData.status === 'Approved' && (
            <button 
              className="btn btn-gold" 
              onClick={handleShare}
              style={{ width: '100%', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', padding: '1rem' }}
            >
              <Share2 size={20} /> Share My Nomination & ID
            </button>
          )}
          
          <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
            {applicationData.status === 'Approved' 
              ? "Congratulations! Your application is live. Ask your network to vote for you on the Public Voting page."
              : applicationData.status === 'Stage 1 Completed'
              ? "You have completed Stage 1. Please click the link sent to your email to complete Stage 2 and submit your application for review."
              : "Your application has been received and is currently under review by our jury. Please check back later."}
          </p>
        </div>
      ) : (
        // DASHBOARD FOR USERS WHO HAVEN'T APPLIED YET
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {/* Corporate Card */}
          <div className="card card-dark" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Building2 size={64} color="var(--color-secondary)" style={{ marginBottom: '1.5rem' }} />
            <h3>Corporate Leadership Awards</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
              Corporate Leadership Awards recognize outstanding businesses, visionary leaders, and their exceptional contributions to the industry.
            </p>
            <button className="btn btn-gold" style={{ marginTop: 'auto', width: '80%' }} onClick={() => handleApplyClick('corporate')}>Apply Now</button>
          </div>

          {/* Influencer Card */}
          <div className="card card-dark" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Mic2 size={64} color="var(--color-secondary)" style={{ marginBottom: '1.5rem' }} />
            <h3>Influencer Excellence Awards</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
              Influencer Excellence Awards highlight top voices, creators, and digital trendsetters shaping the online landscape.
            </p>
            <button className="btn btn-gold" style={{ marginTop: 'auto', width: '80%' }} onClick={() => handleApplyClick('influencer')}>Apply Now</button>
          </div>
        </div>
      )}

      {/* Application Form Modal/Section */}
      {activeForm && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
          backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000,
          overflowY: 'auto', padding: '2rem 0'
        }}>
          <div className="card" style={{ width: '95%', maxWidth: '650px', position: 'relative', backgroundColor: 'var(--color-primary)', margin: 'auto' }}>
            <button onClick={() => setActiveForm(null)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer' }}>
              <X size={24} />
            </button>
            
            {/* Progress Stepper */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', padding: '0 1rem' }}>
              <div style={{ 
                width: '32px', height: '32px', borderRadius: '50%', backgroundColor: currentStage >= 1 ? 'var(--color-secondary)' : '#333', 
                display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: 'var(--color-primary)', fontSize: '0.9rem'
              }}>1</div>
              <div style={{ flex: 1, height: '2px', backgroundColor: currentStage >= 2 ? 'var(--color-secondary)' : '#333' }}></div>
              <div style={{ 
                width: '32px', height: '32px', borderRadius: '50%', backgroundColor: currentStage >= 2 ? 'var(--color-secondary)' : '#333', 
                display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: 'var(--color-primary)', fontSize: '0.9rem'
              }}>2</div>
            </div>

            <h3 style={{ color: 'var(--color-secondary)', marginBottom: '0.5rem', textAlign: 'center' }}>
              {activeForm === 'corporate' ? 'Corporate Leadership' : 'Influencer Excellence'} Award
            </h3>
            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '2rem' }}>
              {currentStage === 1 ? 'Stage 1: Personal & Professional Information' : 'Stage 2: Nomination Details & Achievements'}
            </p>
            
            <form onSubmit={currentStage === 1 ? nextStage : handleSubmit}>
              {currentStage === 1 ? (
                /* STAGE 1 FORM */
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Full Name</label>
                      <input type="text" name="name" className="form-control" value={formData.name || ''} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Age</label>
                      <input type="number" name="age" className="form-control" value={formData.age || ''} onChange={handleChange} required />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Gender</label>
                    <select name="gender" className="form-control" value={formData.gender || ''} onChange={handleChange} required>
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Company Name</label>
                      <input type="text" name="company" className="form-control" value={formData.company || ''} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Designation</label>
                      <input type="text" name="designation" className="form-control" value={formData.designation || ''} onChange={handleChange} required />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Mobile Number</label>
                      <input type="tel" name="mobile" className="form-control" value={formData.mobile || ''} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Mail (Email Address)</label>
                      <input type="email" name="email" className="form-control" value={formData.email || ''} onChange={handleChange} required />
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                    <button type="submit" className="btn btn-gold" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      Continue <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              ) : (
                /* STAGE 2 FORM */
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Award Category</label>
                    <select name="category" className="form-control" value={formData.category || ''} onChange={handleChange} required>
                      <option value="">Select a Category</option>
                      {activeForm === 'corporate' ? (
                        <>
                          <option value="Leadership Excellence">Leadership Excellence</option>
                          <option value="Innovation Award">Innovation Award</option>
                          <option value="CEO of the Year">CEO of the Year</option>
                          <option value="Best Workplace Culture">Best Workplace Culture</option>
                          <option value="Excellence in CSR">Excellence in CSR</option>
                          <option value="Tech Innovator of the Year">Tech Innovator of the Year</option>
                          <option value="Women in Leadership">Women in Leadership</option>
                          <option value="Sustainability Leader">Sustainability Leader</option>
                        </>
                      ) : (
                        <>
                          <option value="Content Quality">Content Quality</option>
                          <option value="Audience Engagement">Audience Engagement</option>
                          <option value="Best Content Creator">Best Content Creator</option>
                          <option value="Social Impact Influencer">Social Impact Influencer</option>
                          <option value="Emerging Influencer">Emerging Influencer</option>
                          <option value="Lifestyle & Fashion Icon">Lifestyle & Fashion Icon</option>
                          <option value="Tech & Education">Tech & Education</option>
                          <option value="Fitness & Wellness">Fitness & Wellness</option>
                        </>
                      )}
                    </select>
                  </div>
                  {activeForm === 'corporate' ? (
                    <>
                      <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Total Experience (Years)</label>
                        <input type="text" name="experience" className="form-control" value={formData.experience || ''} onChange={handleChange} required placeholder="e.g. 10+ Years" />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--color-text-light)' }}>LinkedIn URL</label>
                        <input type="url" name="linkedin" className="form-control" value={formData.linkedin || ''} onChange={handleChange} required placeholder="https://linkedin.com/in/username" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Social Media Links</label>
                        <input type="text" name="socialLinks" className="form-control" value={formData.socialLinks || ''} onChange={handleChange} required placeholder="Instagram, YouTube, etc." />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Total Followers</label>
                        <input type="number" name="followers" className="form-control" value={formData.followers || ''} onChange={handleChange} required />
                      </div>
                    </>
                  )}

                  <div className="form-group">
                    <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Achievements / Awards Won</label>
                    <textarea name="achievements" className="form-control" rows="3" value={formData.achievements || ''} onChange={handleChange} required placeholder="List your key milestones..."></textarea>
                  </div>

                  <div className="form-group">
                    <label className="form-label" style={{ color: 'var(--color-text-light)' }}>Detailed Description / Pitch</label>
                    <textarea name="description" className="form-control" rows="4" value={formData.description || ''} onChange={handleChange} required placeholder="Why should you win this award?"></textarea>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                    <button type="button" className="btn btn-outline" onClick={prevStage} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <ChevronLeft size={18} /> Back
                    </button>
                    <button type="submit" className="btn btn-gold">Submit Nomination</button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
