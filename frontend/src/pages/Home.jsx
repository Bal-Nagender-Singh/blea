import React from 'react';
import { Link } from 'react-router-dom';
import { 
  UserPlus, FileText, ClipboardCheck, Trophy, 
  Shield, Eye, TrendingUp, Globe, 
  Scale, BarChart, CheckCircle, Star,
  Building, Lightbulb, PlaySquare, Camera,
  Newspaper, Users, Megaphone, ChevronDown, ChevronUp
} from 'lucide-react';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div style={{ 
      backgroundColor: isOpen ? 'rgba(212, 175, 55, 0.08)' : 'rgba(30, 42, 71, 0.4)', 
      borderRadius: '16px', 
      border: `1px solid ${isOpen ? 'var(--color-secondary)' : 'rgba(255,255,255,0.05)'}`,
      overflow: 'hidden',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: isOpen ? '0 10px 30px -10px rgba(212, 175, 55, 0.15), inset 0 0 15px rgba(212, 175, 55, 0.05)' : 'none',
      transform: isOpen ? 'scale(1.01)' : 'scale(1)',
    }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          padding: '1.5rem 1.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'none',
          border: 'none',
          color: isOpen ? 'var(--color-secondary)' : 'white',
          fontSize: '1.05rem',
          fontWeight: '700',
          cursor: 'pointer',
          textAlign: 'left',
          transition: 'color 0.3s ease'
        }}
      >
        <span style={{ flex: 1, paddingRight: '1rem' }}>{question}</span>
        <div style={{ 
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', 
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: isOpen ? 'var(--color-secondary)' : 'rgba(255,255,255,0.05)',
          borderRadius: '50%',
          width: '32px',
          height: '32px'
        }}>
          <ChevronDown size={18} color={isOpen ? 'var(--color-primary)' : 'rgba(255,255,255,0.3)'} />
        </div>
      </button>
      <div style={{ 
        maxHeight: isOpen ? '250px' : '0', 
        overflow: 'hidden', 
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        opacity: isOpen ? 1 : 0,
        backgroundColor: 'rgba(0,0,0,0.15)'
      }}>
        <div style={{ 
          padding: '0 1.75rem 1.75rem 1.75rem', 
          color: 'rgba(255,255,255,0.7)', 
          fontSize: '1rem', 
          lineHeight: '1.7',
          borderTop: '1px solid rgba(212, 175, 55, 0.1)',
          paddingTop: '1rem'
        }}>
          {answer}
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  return (
    <div style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-text-light)' }}>
      {/* Hero Section */}
      <section style={{ 
        textAlign: 'center', 
        padding: '8rem 20px', 
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Symbols */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '800px',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%)',
          zIndex: 0
        }}></div>
        
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          border: '1px solid rgba(212, 175, 55, 0.1)',
          borderRadius: '50%',
          zIndex: 0
        }}></div>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '400px',
          height: '400px',
          border: '1px solid rgba(212, 175, 55, 0.05)',
          borderRadius: '50%',
          zIndex: 0
        }}></div>

        {/* Floating Icons */}
        <div className="floating" style={{ position: 'absolute', top: '15%', left: '10%', opacity: 0.4, color: 'var(--color-secondary)', animationDelay: '0s' }}>
          <Trophy size={64} />
        </div>
        <div className="floating" style={{ position: 'absolute', top: '20%', right: '15%', opacity: 0.3, color: 'var(--color-secondary)', animationDelay: '1s' }}>
          <Star size={48} />
        </div>
        <div className="floating" style={{ position: 'absolute', bottom: '20%', left: '15%', opacity: 0.3, color: 'var(--color-secondary)', animationDelay: '2s' }}>
          <Shield size={56} />
        </div>
        <div className="floating" style={{ position: 'absolute', bottom: '15%', right: '10%', opacity: 0.4, color: 'var(--color-secondary)', animationDelay: '1.5s' }}>
          <Trophy size={72} />
        </div>
        
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px', margin: '0 auto' }}>
          <div className="animate-fade-in" style={{ display: 'inline-block', backgroundColor: 'rgba(212, 175, 55, 0.1)', padding: '0.5rem 1.5rem', borderRadius: '30px', border: '1px solid rgba(212, 175, 55, 0.3)', marginBottom: '2rem' }}>
            <p style={{ color: 'var(--color-secondary)', fontWeight: '600', letterSpacing: '2px', fontSize: '0.85rem', margin: 0, textTransform: 'uppercase' }}>
              Recognizing Excellence Across Bharat
            </p>
          </div>
          
          <h1 className="animate-fade-in" style={{ fontSize: '4.5rem', fontWeight: '800', marginBottom: '1.5rem', lineHeight: '1.1', letterSpacing: '-1px' }}>
            Nominate for the <br />
            <span style={{ 
              background: 'linear-gradient(to right, var(--color-secondary), #fff, var(--color-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: '900'
            }}>
              Bharat Leadership Excellence Awards
            </span>
          </h1>
          
          <p className="animate-fade-in" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.25rem', marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3rem', lineHeight: '1.6' }}>
            A prestigious platform dedicated to honoring the visionaries, trailblazers, and digital icons who are shaping the future of our nation.
          </p>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="process" style={{ padding: '5rem 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
        <p style={{ color: 'var(--color-secondary)', fontWeight: '600', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
          How it works
        </p>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '4rem' }}>
          Your Journey to <span style={{ color: 'var(--color-secondary)' }}>Recognition</span>
        </h2>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', maxWidth: '1200px', margin: '0 auto' }}>
          {/* Step 1 */}
          <div style={{ flex: '1', minWidth: '200px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(212, 175, 55, 0.05)', border: '1px solid rgba(212, 175, 55, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <UserPlus size={32} color="var(--color-secondary)" />
            </div>
            <p style={{ color: 'var(--color-secondary)', fontSize: '0.8rem', fontWeight: '600', letterSpacing: '1px', marginBottom: '0.5rem' }}>STEP 01</p>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Register & Login</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>Create your account and choose between Corporate or Influencer track.</p>
          </div>
          {/* Step 2 */}
          <div style={{ flex: '1', minWidth: '200px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(212, 175, 55, 0.05)', border: '1px solid rgba(212, 175, 55, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <FileText size={32} color="var(--color-secondary)" />
            </div>
            <p style={{ color: 'var(--color-secondary)', fontSize: '0.8rem', fontWeight: '600', letterSpacing: '1px', marginBottom: '0.5rem' }}>STEP 02</p>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Submit Application</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>Fill in your details, achievements, and supporting documents.</p>
          </div>
          {/* Step 3 */}
          <div style={{ flex: '1', minWidth: '200px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(212, 175, 55, 0.05)', border: '1px solid rgba(212, 175, 55, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <ClipboardCheck size={32} color="var(--color-secondary)" />
            </div>
            <p style={{ color: 'var(--color-secondary)', fontSize: '0.8rem', fontWeight: '600', letterSpacing: '1px', marginBottom: '0.5rem' }}>STEP 03</p>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Review & Evaluation</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>Expert jury evaluates applications using criteria-based scoring.</p>
          </div>
          {/* Step 4 */}
          <div style={{ flex: '1', minWidth: '200px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(212, 175, 55, 0.05)', border: '1px solid rgba(212, 175, 55, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Trophy size={32} color="var(--color-secondary)" />
            </div>
            <p style={{ color: 'var(--color-secondary)', fontSize: '0.8rem', fontWeight: '600', letterSpacing: '1px', marginBottom: '0.5rem' }}>STEP 04</p>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Awards Announced</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>Winners are publicly announced and celebrated on the platform.</p>
          </div>
        </div>
      </section>

      {/* Evaluation Process Section */}
      <section id="jury" style={{ padding: '5rem 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <p style={{ color: 'var(--color-secondary)', fontWeight: '600', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
              Evaluation Process
            </p>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
              Judged by <span style={{ color: 'var(--color-secondary)' }}>Experts</span>
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
              Our distinguished jury panel comprises industry veterans, thought leaders, and domain experts who bring decades of experience to ensure every nomination is evaluated with the highest standards of integrity.
            </p>
          </div>
          
          <div style={{ flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Card 1 */}
            <div style={{ backgroundColor: 'var(--color-accent)', padding: '1.5rem', borderRadius: '12px', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '8px', backgroundColor: 'rgba(212, 175, 55, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Scale size={24} color="var(--color-secondary)" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Fair & Unbiased</h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', margin: 0 }}>Multi-member jury with structured scoring eliminates individual bias.</p>
              </div>
            </div>
            {/* Card 2 */}
            <div style={{ backgroundColor: 'var(--color-accent)', padding: '1.5rem', borderRadius: '12px', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '8px', backgroundColor: 'rgba(212, 175, 55, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <BarChart size={24} color="var(--color-secondary)" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Criteria-Based Scoring</h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', margin: 0 }}>Weighted scoring system (1-10) across leadership, innovation, and impact.</p>
              </div>
            </div>
            {/* Card 3 */}
            <div style={{ backgroundColor: 'var(--color-accent)', padding: '1.5rem', borderRadius: '12px', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '8px', backgroundColor: 'rgba(212, 175, 55, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <CheckCircle size={24} color="var(--color-secondary)" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Full Transparency</h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', margin: 0 }}>Audit logs track every evaluation decision for complete accountability.</p>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Benefits of Participation */}
      <section style={{ padding: '6rem 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <p style={{ color: 'var(--color-secondary)', fontWeight: '600', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
              Why Participate?
            </p>
            <h2 style={{ fontSize: '2.8rem', fontWeight: '800', marginBottom: '1.5rem' }}>
              Benefits of <span style={{ color: 'var(--color-secondary)' }}>Participation</span>
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto' }}>
              Join an elite group of visionaries and gain the recognition you deserve for your outstanding contributions.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {/* National Recognition */}
            <div className="category-card" style={{ backgroundColor: 'rgba(30, 42, 71, 0.4)', padding: '2.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
              <Star size={48} color="var(--color-secondary)" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', color: 'white' }}>National Recognition</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', margin: 0 }}>
                Your achievements will be recognized across India's leadership landscape, positioning you among the nation's most distinguished icons and visionaries.
              </p>
            </div>

            {/* Media Coverage */}
            <div className="category-card" style={{ backgroundColor: 'rgba(30, 42, 71, 0.4)', padding: '2.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
              <Newspaper size={48} color="var(--color-secondary)" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', color: 'white' }}>Media Coverage</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', margin: 0 }}>
                Extensive coverage across leading business platforms, newspapers, and digital channels to showcase your success story to a wider national audience.
              </p>
            </div>

            {/* Certificate & Trophy */}
            <div className="category-card" style={{ backgroundColor: 'rgba(30, 42, 71, 0.4)', padding: '2.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
              <Trophy size={48} color="var(--color-secondary)" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', color: 'white' }}>Certificate & Trophy</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', margin: 0 }}>
                Receive a prestigious physical trophy and a beautifully crafted certificate that symbolizes your unwavering commitment to leadership and excellence.
              </p>
            </div>

            {/* Networking */}
            <div className="category-card" style={{ backgroundColor: 'rgba(30, 42, 71, 0.4)', padding: '2.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
              <Users size={48} color="var(--color-secondary)" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', color: 'white' }}>Elite Networking</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', margin: 0 }}>
                Connect with top CEOs, industry veterans, and digital trailblazers at our grand award ceremony and exclusive high-level networking events.
              </p>
            </div>

            {/* Brand Visibility */}
            <div className="category-card" style={{ backgroundColor: 'rgba(30, 42, 71, 0.4)', padding: '2.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
              <Megaphone size={48} color="var(--color-secondary)" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', color: 'white' }}>Brand Visibility</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', margin: 0 }}>
                Significantly enhance your corporate or personal brand value and credibility. Feature in our exclusive award directory for increased national visibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two Tracks Section */}
      <section id="categories" style={{ padding: '5rem 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem' }}>
          Two Tracks, One <span style={{ color: 'var(--color-secondary)' }}>Vision</span>
        </h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', marginBottom: '4rem' }}>
          Whether you're a corporate leader or a digital influencer, there's a category for your excellence.
        </p>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', maxWidth: '1200px', margin: '0 auto', textAlign: 'left' }}>
          {/* Corporate Awards */}
          <div style={{ flex: '1', minWidth: '300px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem', borderBottom: '2px solid rgba(212, 175, 55, 0.2)', paddingBottom: '1rem' }}>
              <Building size={32} color="var(--color-secondary)" />
              <h3 style={{ fontSize: '1.8rem', margin: 0, fontWeight: '700' }}>
                Corporate <span style={{ color: 'var(--color-secondary)' }}>Awards</span>
              </h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.2rem' }}>
              {[
                { title: 'Leadership Excellence', desc: 'Recognizing visionary leaders driving organizational growth.', icon: <Trophy size={20} /> },
                { title: 'Innovation Award', desc: 'Celebrating breakthrough innovations transforming industries.', icon: <Lightbulb size={20} /> },
                { title: 'CEO of the Year', desc: 'Honoring exceptional chief executives with outstanding leadership.', icon: <CheckCircle size={20} /> },
                { title: 'Best Workplace Culture', desc: 'Recognizing companies that prioritize employee well-being.', icon: <UserPlus size={20} /> },
                { title: 'Excellence in CSR', desc: 'Honoring organizations making a significant social impact.', icon: <Globe size={20} /> },
                { title: 'Tech Innovator of the Year', desc: 'For those leading the way in technological advancement.', icon: <TrendingUp size={20} /> },
                { title: 'Women in Leadership', desc: 'Celebrating trailblazing women who inspire change.', icon: <Shield size={20} /> },
                { title: 'Sustainability Leader', desc: 'Recognizing commitment to environmental sustainability.', icon: <Scale size={20} /> }
              ].map((award, index) => (
                <div key={index} className="category-card" style={{ 
                  backgroundColor: 'rgba(255,255,255,0.03)', 
                  padding: '1.5rem', 
                  borderRadius: '16px',
                  border: '1px solid rgba(212, 175, 55, 0.1)',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  gap: '1.2rem',
                  alignItems: 'flex-start',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{ 
                    width: '45px', 
                    height: '45px', 
                    borderRadius: '12px', 
                    backgroundColor: 'rgba(212, 175, 55, 0.1)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: 'var(--color-secondary)',
                    flexShrink: 0
                  }}>
                    {award.icon}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.4rem', color: 'var(--color-secondary)', fontWeight: '600' }}>{award.title}</h4>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>{award.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Influencer Awards */}
          <div style={{ flex: '1', minWidth: '300px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem', borderBottom: '2px solid rgba(212, 175, 55, 0.2)', paddingBottom: '1rem' }}>
              <PlaySquare size={32} color="var(--color-secondary)" />
              <h3 style={{ fontSize: '1.8rem', margin: 0, fontWeight: '700' }}>
                Influencer <span style={{ color: 'var(--color-secondary)' }}>Awards</span>
              </h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.2rem' }}>
              {[
                { title: 'Content Quality', desc: 'Outstanding content that educates, inspires, and entertains.', icon: <FileText size={20} /> },
                { title: 'Audience Engagement', desc: 'Exceptional community building and meaningful interaction.', icon: <BarChart size={20} /> },
                { title: 'Best Content Creator', desc: 'Recognizing consistency and creativity across platforms.', icon: <Trophy size={20} /> },
                { title: 'Social Impact Influencer', desc: 'Using influence to drive awareness for social causes.', icon: <Globe size={20} /> },
                { title: 'Emerging Influencer', desc: 'Celebrating rising stars making waves in the digital space.', icon: <TrendingUp size={20} /> },
                { title: 'Lifestyle & Fashion Icon', desc: 'Honoring trendsetters in lifestyle, fashion, and beauty.', icon: <Camera size={20} /> },
                { title: 'Tech & Education', desc: 'For influencers simplifying complex topics and teaching others.', icon: <Lightbulb size={20} /> },
                { title: 'Fitness & Wellness', desc: 'Inspiring healthy living and mental well-veing.', icon: <CheckCircle size={20} /> }
              ].map((award, index) => (
                <div key={index} className="category-card" style={{ 
                  backgroundColor: 'rgba(255,255,255,0.03)', 
                  padding: '1.5rem', 
                  borderRadius: '16px',
                  border: '1px solid rgba(212, 175, 55, 0.1)',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  gap: '1.2rem',
                  alignItems: 'flex-start',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{ 
                    width: '45px', 
                    height: '45px', 
                    borderRadius: '12px', 
                    backgroundColor: 'rgba(212, 175, 55, 0.1)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: 'var(--color-secondary)',
                    flexShrink: 0
                  }}>
                    {award.icon}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.4rem', color: 'var(--color-secondary)', fontWeight: '600' }}>{award.title}</h4>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>{award.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section id="faq" style={{ padding: '6rem 20px', backgroundColor: 'var(--color-background)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <p style={{ color: 'var(--color-secondary)', fontWeight: '600', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
              Got Questions?
            </p>
            <h2 style={{ fontSize: '2.8rem', fontWeight: '800', marginBottom: '1.5rem' }}>
              Frequently Asked <span style={{ color: 'var(--color-secondary)' }}>Questions</span>
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto' }}>
              Find answers to common questions about the nomination, selection, and recognition process.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '1.5rem' }}>
            {/* Column 1 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { q: "If I get 300 votes, will I get the award?", a: "Votes are a key evaluation factor, but the final decision is based on a combination of public voting and the expert jury's scoring to ensure merit-based recognition." },
                { q: "Is there any registration fee to participate?", a: "Participation is currently open without any initial registration fee for basic categories." },
                { q: "Who can apply?", a: "Any corporate leader or digital influencer who has demonstrated exceptional impact in their respective field can apply." },
                { q: "How are winners decided?", a: "Winners are decided based on a weighted system: 40% public voting and 60% jury evaluation based on leadership, innovation, and impact." },
                { q: "How many votes can one person cast?", a: "Each registered user can cast one vote per category to maintain fairness." },
                { q: "Will everyone get an award?", a: "No, awards are competitive and only given to top-performing nominees in each category." },
                { q: "How many awards will be given?", a: "There are multiple award categories across both Corporate and Influencer tracks. Usually, one winner and two runners-up per category." },
                { q: "Will I get an offline or online award?", a: "Awardees will receive a physical trophy and certificate at our grand offline ceremony." },
                { q: "Can I share my nomination for voting?", a: "Yes, you are encouraged to share your unique nomination ID on social media to gather support." },
                { q: "What documents do I need?", a: "You'll need professional ID, proof of achievements, and any supporting media or documents for your nomination." }
              ].map((item, i) => (
                <FAQItem key={i} question={item.q} answer={item.a} />
              ))}
            </div>

            {/* Column 2 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { q: "Can I attend the ceremony if I don't win?", a: "Yes, the ceremony is open to all nominees and invited guests, subject to seat availability." },
                { q: "Will travel and accommodation be provided?", a: "Travel and accommodation expenses are typically borne by the participants, unless specified for certain VIP categories." },
                { q: "Can I nominate myself?", a: "Yes, self-nominations are accepted and encouraged if you believe you meet the criteria." },
                { q: "Can one person win multiple awards?", a: "Yes, if you excel in multiple distinct categories and apply for them separately." },
                { q: "Is there a dress code?", a: "Yes, the grand award ceremony is a black-tie/formal event." },
                { q: "How will I know if I'm selected?", a: "Selected finalists will be notified via email and through the user dashboard." },
                { q: "Can I update my profile after nomination?", a: "Profiles can be updated until the Phase 2 submission is finalized." },
                { q: "What if two people have strong profiles?", a: "In such cases, the jury's qualitative assessment of innovation and impact becomes the tie-breaker." },
                { q: "Will there be media coverage?", a: "Yes, the event will be covered by leading national news and digital media platforms." },
                { q: "What benefits do awardees get?", a: "Awardees get national recognition, media exposure, networking opportunities, and the official BLEA trophy." }
              ].map((item, i) => (
                <FAQItem key={i} question={item.q} answer={item.a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '3rem 20px', backgroundColor: 'var(--color-primary)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '3rem', justifyContent: 'space-between' }}>
          <div style={{ flex: '1', minWidth: '250px' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', marginBottom: '1rem' }}>
              <Trophy size={24} color="var(--color-secondary)" />
              <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--color-secondary)', letterSpacing: '1px' }}>BLEA</span>
            </Link>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Bharat Leadership Excellence Awards — a comprehensive, transparent, and scalable ecosystem for recognizing corporate and influencer excellence.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>

              <li><a href="/#categories" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', textDecoration: 'none' }}>Categories</a></li>
              <li><a href="/#jury" style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', textDecoration: 'none' }}>Jury</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Contact</h4>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>info@bharatleadershipawards.in</p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>+91 XXXX XXXXXX</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
