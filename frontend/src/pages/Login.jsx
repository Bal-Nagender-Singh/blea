import { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Trophy, Eye, EyeOff, Mail, Lock, User as UserIcon, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [mode, setMode] = useState('login'); // 'login', 'register', 'forgot', 'reset'
  const [step, setStep] = useState('input'); // 'input', 'otp'
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [otp, setOtp] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if ((mode === 'register' || mode === 'reset') && formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }

    try {
      if (mode === 'login' || mode === 'register') {
        if (step === 'input') {
          const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
          await axios.post(endpoint, formData);
          setStep('otp');
          setMessage(`Verification code sent to ${formData.email}.`);
        } else {
          const res = await axios.post('/api/auth/verify-otp', { email: formData.email, otp });
          login(res.data.user, res.data.token);
          const from = location.state?.from?.pathname || '/';
          navigate(res.data.user.role === 'admin' ? '/admin' : from);
        }
      } else if (mode === 'forgot') {
        await axios.post('/api/auth/forgot-password', { email: formData.email });
        setMode('reset');
        setStep('otp');
        setMessage('Reset code sent to your email.');
      } else if (mode === 'reset') {
        if (step === 'otp') {
          if (otp.length === 6) {
            setStep('input');
            setMessage('Code verified. Set your new password.');
          } else {
            setError('Enter valid 6-digit code');
          }
        } else {
          await axios.post('/api/auth/reset-password', { 
            email: formData.email, 
            otp, 
            newPassword: formData.password 
          });
          setMessage('Password reset! Please sign in.');
          setMode('login');
          setStep('input');
          setFormData({ ...formData, password: '', confirmPassword: '' });
          setOtp('');
        }
      }
    } catch (err) {
      setError(err.response?.data || 'Connection error');
    }
  };

  const handleResendOTP = async () => {
    try {
      await axios.post('/api/auth/resend-otp', { email: formData.email });
      setMessage('New code sent!');
    } catch (err) {
      setError('Failed to resend code');
    }
  };

  const toggleMode = (newMode) => {
    setMode(newMode);
    setStep('input');
    setError('');
    setMessage('');
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '85vh', 
      padding: '1rem',
      position: 'relative'
    }}>
      {/* Background Decorative Elements */}
      <div style={{ position: 'absolute', top: '10%', left: '5%', opacity: 0.1, color: 'var(--color-secondary)', zIndex: 0 }} className="floating">
        <Trophy size={120} />
      </div>
      <div style={{ position: 'absolute', bottom: '10%', right: '5%', opacity: 0.1, color: 'var(--color-secondary)', zIndex: 0, animationDelay: '1s' }} className="floating">
        <ShieldCheck size={100} />
      </div>

      <div className="animate-fade-in" style={{ 
        width: '100%', 
        maxWidth: '460px', 
        backgroundColor: 'rgba(10, 17, 40, 0.7)', 
        backdropFilter: 'blur(20px) saturate(180%)',
        border: '1px solid rgba(212, 175, 55, 0.15)', 
        borderRadius: '28px',
        padding: '3.5rem 3rem',
        boxShadow: '0 40px 100px -20px rgba(0, 0, 0, 0.8), 0 0 20px rgba(212, 175, 55, 0.05)',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Top Glow Accent */}
        <div style={{ 
          position: 'absolute', 
          top: '-1px', 
          left: '20%', 
          right: '20%', 
          height: '2px', 
          background: 'linear-gradient(90deg, transparent, var(--color-secondary), transparent)',
          boxShadow: '0 0 15px var(--color-secondary)'
        }}></div>

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ 
            display: 'inline-flex', 
            padding: '1.2rem', 
            borderRadius: '24px', 
            backgroundColor: 'rgba(212, 175, 55, 0.08)', 
            marginBottom: '2rem',
            border: '1px solid rgba(212, 175, 55, 0.2)',
            boxShadow: 'inset 0 0 20px rgba(212, 175, 55, 0.05)'
          }}>
            <Trophy size={44} color="var(--color-secondary)" />
          </div>
          <h2 style={{ 
            color: 'white', 
            fontSize: '2.2rem', 
            fontWeight: '800', 
            margin: 0, 
            letterSpacing: '-0.03em',
            background: 'linear-gradient(to bottom, #fff, #aaa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            {step === 'otp' ? 'Verification' : (
              mode === 'login' ? 'Welcome Back' : 
              mode === 'register' ? 'Join Excellence' : 
              mode === 'forgot' ? 'Reset Access' : 'Secure Account'
            )}
          </h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '1rem', marginTop: '0.75rem', fontWeight: '500' }}>
            {step === 'otp' ? 'Enter the secure code sent to you' : (
              mode === 'login' ? 'Continue your journey to recognition' : 
              mode === 'register' ? 'Create your platform profile today' :
              mode === 'forgot' ? 'Enter your email to recover access' : 'Define your new secure password'
            )}
          </p>
        </div>

        {error && (
          <div style={{ 
            backgroundColor: 'rgba(220, 53, 69, 0.1)', color: '#ff8a8a', padding: '1rem', borderRadius: '14px', 
            marginBottom: '2.5rem', textAlign: 'center', border: '1px solid rgba(220, 53, 69, 0.3)', fontSize: '0.9rem',
            animation: 'fadeIn 0.3s ease'
          }}>
            {error}
          </div>
        )}
        
        {message && (
          <div style={{ 
            backgroundColor: 'rgba(40, 167, 69, 0.1)', color: '#6bed9a', padding: '1rem', borderRadius: '14px', 
            marginBottom: '2.5rem', textAlign: 'center', border: '1px solid rgba(40, 167, 69, 0.3)', fontSize: '0.9rem',
            animation: 'fadeIn 0.3s ease'
          }}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {step === 'input' ? (
            <>
              {mode === 'register' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'rgba(212,175,55,0.7)', marginLeft: '0.2rem' }}>FULL NAME</label>
                  <div style={{ position: 'relative' }}>
                    <UserIcon size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.25)' }} />
                    <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required placeholder="Ex: John Doe" 
                      style={{ 
                        paddingLeft: '3rem', height: '52px', borderRadius: '14px', backgroundColor: 'rgba(0,0,0,0.2)', 
                        border: '1px solid rgba(255,255,255,0.08)', color: 'white', fontSize: '1rem', width: '100%',
                        transition: 'all 0.3s ease'
                      }} 
                    />
                  </div>
                </div>
              )}
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'rgba(212,175,55,0.7)', marginLeft: '0.2rem' }}>EMAIL ADDRESS</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.25)' }} />
                  <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required placeholder="name@company.com" 
                    style={{ 
                      paddingLeft: '3rem', height: '52px', borderRadius: '14px', backgroundColor: 'rgba(0,0,0,0.2)', 
                      border: '1px solid rgba(255,255,255,0.08)', color: 'white', fontSize: '1rem', width: '100%',
                      transition: 'all 0.3s ease'
                    }} 
                  />
                </div>
              </div>

              {mode !== 'forgot' && (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'rgba(212,175,55,0.7)', marginLeft: '0.2rem' }}>PASSWORD</label>
                    <div style={{ position: 'relative' }}>
                      <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.25)' }} />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        name="password" 
                        className="form-control" 
                        value={formData.password} 
                        onChange={handleChange} 
                        required 
                        placeholder="••••••••"
                        style={{ 
                          paddingLeft: '3rem', paddingRight: '3rem', height: '52px', borderRadius: '14px', 
                          backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.08)', 
                          color: 'white', fontSize: '1rem', width: '100%', transition: 'all 0.3s ease'
                        }}
                      />
                      <div onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'rgba(255,255,255,0.25)' }}>
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </div>
                    </div>
                  </div>

                  {(mode === 'register' || mode === 'reset') && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'rgba(212,175,55,0.7)', marginLeft: '0.2rem' }}>CONFIRM PASSWORD</label>
                      <div style={{ position: 'relative' }}>
                        <ShieldCheck size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.25)' }} />
                        <input 
                          type={showConfirmPassword ? "text" : "password"} 
                          name="confirmPassword" 
                          className="form-control" 
                          value={formData.confirmPassword} 
                          onChange={handleChange} 
                          required 
                          placeholder="••••••••"
                          style={{ 
                            paddingLeft: '3rem', paddingRight: '3rem', height: '52px', borderRadius: '14px', 
                            backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.08)', 
                            color: 'white', fontSize: '1rem', width: '100%', transition: 'all 0.3s ease'
                          }}
                        />
                        <div onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'rgba(255,255,255,0.25)' }}>
                          {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              <button type="submit" className="btn btn-gold" style={{ 
                width: '100%', height: '54px', borderRadius: '16px', fontWeight: '700', fontSize: '1.1rem', 
                marginTop: '1rem', boxShadow: '0 10px 20px -5px rgba(212, 175, 55, 0.3)', border: 'none' 
              }}>
                {mode === 'login' ? 'Sign In' : mode === 'register' ? 'Create Account' : mode === 'forgot' ? 'Get Reset Code' : 'Update Password'}
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
                <input 
                  type="text" className="form-control" value={otp} onChange={(e) => setOtp(e.target.value)} maxLength={6} placeholder="000000"
                  style={{ 
                    textAlign: 'center', fontSize: '2rem', letterSpacing: '8px', height: '64px', borderRadius: '16px', 
                    backgroundColor: 'rgba(0,0,0,0.3)', border: '2px solid var(--color-secondary)', color: 'var(--color-secondary)', 
                    fontWeight: '800', width: '100%', boxShadow: '0 0 20px rgba(212, 175, 55, 0.1)' 
                  }}
                  required 
                />
              </div>
              <button type="submit" className="btn btn-gold" style={{ width: '100%', height: '54px', borderRadius: '16px', fontWeight: '700', fontSize: '1.1rem' }}>
                Verify & Continue
              </button>
              <button type="button" style={{ background: 'none', border: 'none', color: 'var(--color-secondary)', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer', opacity: 0.8 }} onClick={handleResendOTP}>
                Didn't receive code? Resend Code
              </button>
            </div>
          )}
        </form>

        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
          {mode === 'login' && (
            <button onClick={() => toggleMode('forgot')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.35)', fontSize: '0.9rem', cursor: 'pointer', marginBottom: '1.5rem', width: '100%', fontWeight: '500' }}>
              Lost your password?
            </button>
          )}
          <p style={{ margin: 0, fontSize: '1rem', color: 'rgba(255,255,255,0.4)', fontWeight: '500' }}>
            {mode === 'login' ? (
              <>First time here? <strong style={{ color: 'var(--color-secondary)', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '4px' }} onClick={() => toggleMode('register')}>Create Account</strong></>
            ) : (
              <strong style={{ color: 'var(--color-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }} onClick={() => toggleMode('login')}>
                Back to Sign In
              </strong>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
