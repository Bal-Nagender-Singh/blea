import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  Users, CheckCircle, Clock, Download, Trash2, Shield, 
  User as UserIcon, BarChart3, RotateCcw, Edit3, X, Save, Search, 
  UserCheck, UserX, Database
} from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('pending'); // 'pending', 'approved', 'users'
  const [subTab, setSubTab] = useState('all'); // 'all', 'corporate', 'influencer'
  const [data, setData] = useState({ corporate: [], influencer: [], users: [], stats: {} });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Edit State
  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({});

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/admin/all');
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'admin') {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '5rem' }}>
        <Shield size={64} color="var(--color-danger)" style={{ marginBottom: '1rem' }} />
        <h2 style={{ color: 'var(--color-danger)' }}>Access Denied</h2>
        <p style={{ color: 'var(--color-text-muted)' }}>Administrative permissions required.</p>
        <button className="btn btn-gold" style={{ marginTop: '2rem' }} onClick={() => window.location.href = '/'}>Go Home</button>
      </div>
    );
  }

  const handleAction = async (id, action, type) => {
    try {
      if (action === 'approve') {
        await axios.put(`/api/admin/${id}/approve?type=${type}`);
      } else if (action === 'reject') {
        if (!window.confirm('Are you sure you want to delete this record?')) return;
        await axios.delete(`/api/admin/${id}/reject?type=${type}`);
      } else if (action === 'reset') {
        if (!window.confirm('Reset votes for this nominee?')) return;
        await axios.put(`/api/admin/${id}/reset-votes?type=${type}`);
      }
      fetchAllData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUserAction = async (userId, action, currentRole) => {
    try {
      if (action === 'delete') {
        if (!window.confirm('Delete this user?')) return;
        await axios.delete(`/api/admin/user/${userId}`);
      } else if (action === 'role') {
        const newRole = currentRole === 'admin' ? 'user' : 'admin';
        await axios.put(`/api/admin/user/${userId}/role`, { role: newRole });
      }
      fetchAllData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditClick = (item, type) => {
    setEditingItem({ ...item, itemType: type });
    setEditForm({ ...item });
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    try {
      if (editingItem.itemType === 'user') {
        await axios.put(`/api/admin/user/${editingItem._id}`, editForm);
      } else {
        await axios.put(`/api/admin/${editingItem._id}/update?type=${editingItem.itemType}`, editForm);
      }
      setEditingItem(null);
      fetchAllData();
    } catch (err) {
      alert('Error updating data');
    }
  };

  const handleDownloadSingle = (item, type) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(item, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${type}_${item.name.replace(/\s+/g, '_')}_data.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleDownloadPageData = () => {
    const pageData = getFilteredData();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(pageData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    const fileName = activeTab === 'users' ? 'user_directory.json' : `${activeTab}_${subTab}_nominees.json`;
    downloadAnchorNode.setAttribute("download", fileName);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleDownloadImage = async (userId) => {
    try {
      const response = await axios.get(`/api/profile/pic/${userId}/download`, {
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      const fileName = 'profile_image.jpg';
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Error downloading image.');
    }
  };

  const getFilteredData = () => {
    if (activeTab === 'users') {
      return data.users.filter(u => 
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    let list = [];
    if (subTab === 'all') {
      list = [
        ...data.corporate.map(n => ({...n, itemType: 'corporate'})), 
        ...data.influencer.map(n => ({...n, itemType: 'influencer'}))
      ];
    } else {
      list = subTab === 'corporate' 
        ? data.corporate.map(n => ({...n, itemType: 'corporate'})) 
        : data.influencer.map(n => ({...n, itemType: 'influencer'}));
    }

    return list.filter(nom => {
      const matchesStatus = activeTab === 'pending' ? !nom.approved : nom.approved;
      const matchesSearch = nom.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           nom._id.slice(-8).toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem' }}>Loading Admin Panel...</div>;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Shield size={32} color="var(--color-secondary)" /> Admin Panel
      </h2>
      
      {/* ── STATS CARDS ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="card" style={{ padding: '1.5rem', textAlign: 'center', borderBottom: '4px solid var(--color-secondary)' }}>
          <Users size={24} color="var(--color-secondary)" style={{ marginBottom: '0.5rem' }} />
          <h4 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Total Users</h4>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{data.stats.totalUsers || 0}</div>
        </div>
        <div className="card" style={{ padding: '1.5rem', textAlign: 'center', borderBottom: '4px solid #4ade80' }}>
          <BarChart3 size={24} color="#4ade80" style={{ marginBottom: '0.5rem' }} />
          <h4 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Total Votes</h4>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{data.stats.totalVotes || 0}</div>
        </div>
        <div className="card" style={{ padding: '1.5rem', textAlign: 'center', borderBottom: '4px solid #f87171' }}>
          <Clock size={24} color="#f87171" style={{ marginBottom: '0.5rem' }} />
          <h4 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Pending</h4>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{(data.stats.pendingCorp || 0) + (data.stats.pendingInf || 0)}</div>
        </div>
      </div>

      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        {/* ── MAIN TABS ── */}
        <div style={{ display: 'flex', backgroundColor: 'rgba(255,255,255,0.02)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          {[
            { id: 'pending', label: 'Pending Approval', icon: Clock },
            { id: 'approved', label: 'Approved Nominees', icon: CheckCircle },
            { id: 'users', label: 'User Directory', icon: UserIcon }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{ 
                flex: 1, padding: '1.25rem', border: 'none', background: 'none', cursor: 'pointer',
                color: activeTab === tab.id ? 'var(--color-secondary)' : 'var(--color-text-muted)',
                fontWeight: 'bold', borderBottom: activeTab === tab.id ? '3px solid var(--color-secondary)' : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', transition: '0.3s'
              }}
            >
              <tab.icon size={18} /> {tab.label}
            </button>
          ))}
        </div>

        <div style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              {activeTab !== 'users' && (
                <div style={{ display: 'flex', gap: '0.5rem', backgroundColor: 'rgba(255,255,255,0.05)', padding: '0.3rem', borderRadius: '8px' }}>
                  <button 
                    className={`btn ${subTab === 'all' ? 'btn-gold' : ''}`} 
                    style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', border: 'none', background: subTab === 'all' ? '' : 'none', color: subTab === 'all' ? '' : 'white' }}
                    onClick={() => setSubTab('all')}
                  >All Tracks</button>
                  <button 
                    className={`btn ${subTab === 'corporate' ? 'btn-gold' : ''}`} 
                    style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', border: 'none', background: subTab === 'corporate' ? '' : 'none', color: subTab === 'corporate' ? '' : 'white' }}
                    onClick={() => setSubTab('corporate')}
                  >Corporate</button>
                  <button 
                    className={`btn ${subTab === 'influencer' ? 'btn-gold' : ''}`} 
                    style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', border: 'none', background: subTab === 'influencer' ? '' : 'none', color: subTab === 'influencer' ? '' : 'white' }}
                    onClick={() => setSubTab('influencer')}
                  >Influencer</button>
                </div>
              )}
              <button 
                className="btn btn-outline" 
                onClick={() => handleDownloadPageData()}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', padding: '0.4rem 1rem' }}
              >
                <Download size={16} /> Download {activeTab === 'users' ? 'User Directory' : `${activeTab} ${subTab}`}
              </button>
            </div>
            
            <div style={{ position: 'relative', width: '300px' }}>
              <input 
                type="text" 
                placeholder="Search..." 
                className="form-control" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ padding: '0.6rem 1rem', fontSize: '0.9rem' }}
              />
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
                  {activeTab === 'users' ? (
                    <>
                      <th style={{ padding: '1rem' }}>Name</th>
                      <th style={{ padding: '1rem' }}>Email</th>
                      <th style={{ padding: '1rem' }}>Role</th>
                      <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                    </>
                  ) : (
                    <>
                      <th style={{ padding: '1rem' }}>Nominee (ID)</th>
                      <th style={{ padding: '1rem' }}>Category</th>
                      <th style={{ padding: '1rem' }}>Details</th>
                      <th style={{ padding: '1rem' }}>Votes</th>
                      <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {getFilteredData().map(item => (
                  <tr key={item._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {activeTab === 'users' ? (
                      <>
                        <td style={{ padding: '1rem', fontWeight: '600' }}>{item.name}</td>
                        <td style={{ padding: '1rem' }}>{item.email}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{ 
                            padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold',
                            backgroundColor: item.role === 'admin' ? 'rgba(212, 175, 55, 0.2)' : 'rgba(255,255,255,0.1)',
                            color: item.role === 'admin' ? 'var(--color-secondary)' : 'white'
                          }}>{item.role.toUpperCase()}</span>
                        </td>
                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                            <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => handleDownloadSingle(item, 'user')} title="Download Data"><Download size={16} /></button>
                            <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => handleDownloadImage(item._id)} title="Download Image"><Database size={16} /></button>
                            <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => handleEditClick(item, 'user')} title="Edit"><Edit3 size={16} /></button>
                            <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => handleUserAction(item._id, 'role', item.role)} title="Change Role"><UserCheck size={16} /></button>
                            {item.role !== 'admin' && <button className="btn btn-danger" style={{ padding: '0.5rem' }} onClick={() => handleUserAction(item._id, 'delete')} title="Delete"><UserX size={16} /></button>}
                          </div>
                        </td>
                      </>
                    ) : (
                      <>
                        <td style={{ padding: '1rem' }}>
                          <div style={{ fontWeight: '600' }}>{item.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--color-secondary)' }}>#{item._id.slice(-8).toUpperCase()}</div>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{ 
                            padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold',
                            backgroundColor: item.itemType === 'corporate' ? 'rgba(56, 189, 248, 0.2)' : 'rgba(168, 85, 247, 0.2)',
                            color: item.itemType === 'corporate' ? '#38bdf8' : '#a855f7'
                          }}>{item.itemType.toUpperCase()}</span>
                        </td>
                        <td style={{ padding: '1rem', fontSize: '0.9rem' }}>{item.itemType === 'corporate' ? item.company : `${item.followers.toLocaleString()} Followers`}</td>
                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.votes}</td>
                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                            <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => handleDownloadSingle(item, item.itemType)} title="Download Data"><Download size={16} /></button>
                            <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => handleDownloadImage(item.createdBy)} title="Download Image"><Database size={16} /></button>
                            <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => handleEditClick(item, item.itemType)} title="Edit"><Edit3 size={16} /></button>
                            {activeTab === 'approved' && <button className="btn btn-outline" style={{ padding: '0.5rem', borderColor: '#facc15' }} onClick={() => handleAction(item._id, 'reset', item.itemType)} title="Reset Votes"><RotateCcw size={16} /></button>}
                            {activeTab === 'pending' && <button className="btn btn-success" style={{ padding: '0.5rem' }} onClick={() => handleAction(item._id, 'approve', item.itemType)} title="Approve"><CheckCircle size={16} /></button>}
                            <button className="btn btn-danger" style={{ padding: '0.5rem' }} onClick={() => handleAction(item._id, 'reject', item.itemType)} title="Reject/Delete"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── EDIT MODAL ── */}
      {editingItem && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', backgroundColor: 'var(--color-primary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h3 style={{ color: 'var(--color-secondary)' }}>Edit {editingItem.itemType.toUpperCase()} Record</h3>
              <button onClick={() => setEditingItem(null)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={24} /></button>
            </div>
            
            <form onSubmit={handleEditSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" value={editForm.name || ''} onChange={(e) => setEditForm({...editForm, name: e.target.value})} required />
              </div>
              
              {editingItem.itemType === 'user' ? (
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" value={editForm.email || ''} onChange={(e) => setEditForm({...editForm, email: e.target.value})} required />
                </div>
              ) : (
                <>
                  <div className="form-group">
                    <label className="form-label">{editingItem.itemType === 'corporate' ? 'Company' : 'Social Links'}</label>
                    <input type="text" className="form-control" value={editingItem.itemType === 'corporate' ? editForm.company : editForm.socialLinks} onChange={(e) => setEditForm({...editForm, [editingItem.itemType === 'corporate' ? 'company' : 'socialLinks']: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea className="form-control" rows="4" value={editForm.description || ''} onChange={(e) => setEditForm({...editForm, description: e.target.value})} required />
                  </div>
                </>
              )}

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn btn-gold" style={{ flex: 1 }}><Save size={18} /> Save Changes</button>
                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setEditingItem(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
