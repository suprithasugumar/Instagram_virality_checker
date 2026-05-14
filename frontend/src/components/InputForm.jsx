import React, { useState } from 'react';
import { createPost } from '../api';
import { Send } from 'lucide-react';

const InputForm = ({ onPostAdded }) => {
  const [formData, setFormData] = useState({
    likes: '',
    comments: '',
    shares: '',
    saves: '',
    reach: '',
    postType: 'Reel',
    uploadDate: new Date().toISOString().split('T')[0],
    uploadTime: new Date().getHours()
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let finalValue = value;
    if (name !== 'postType' && name !== 'uploadDate' && name !== 'uploadTime') {
      finalValue = Number(value);
    }
    setFormData({
      ...formData,
      [name]: finalValue
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const newPost = await createPost(formData);
    setLoading(false);
    
    if (newPost) {
      onPostAdded(newPost);
      // Reset form
      setFormData({
        likes: '', comments: '', shares: '', saves: '', reach: '', postType: 'Reel', uploadDate: new Date().toISOString().split('T')[0], uploadTime: new Date().getHours()
      });
    }
  };

  return (
    <div className="glass-card">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Send size={24} color="var(--accent-color)" /> Add New Post Data
      </h2>
      <form onSubmit={handleSubmit} style={{ marginTop: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="input-group">
            <label>Likes</label>
            <input type="number" name="likes" value={formData.likes} onChange={handleChange} required min="0" />
          </div>
          <div className="input-group">
            <label>Comments</label>
            <input type="number" name="comments" value={formData.comments} onChange={handleChange} required min="0" />
          </div>
          <div className="input-group">
            <label>Shares</label>
            <input type="number" name="shares" value={formData.shares} onChange={handleChange} required min="0" />
          </div>
          <div className="input-group">
            <label>Saves</label>
            <input type="number" name="saves" value={formData.saves} onChange={handleChange} required min="0" />
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <div className="input-group">
            <label>Reach</label>
            <input type="number" name="reach" value={formData.reach} onChange={handleChange} required min="1" />
          </div>
          
          <div className="input-group">
            <label>Post Type</label>
            <select name="postType" value={formData.postType} onChange={handleChange}>
              <option value="Reel">Reel</option>
              <option value="Photo">Photo</option>
              <option value="Video">Video</option>
              <option value="Carousel">Carousel</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="input-group">
            <label>Upload Date</label>
            <input type="date" name="uploadDate" value={formData.uploadDate} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Upload Time (Hour 0-23)</label>
            <input type="number" name="uploadTime" min="0" max="23" value={formData.uploadTime} onChange={handleChange} required />
          </div>
        </div>
        
        <button type="submit" className="btn" disabled={loading} style={{ marginTop: '16px' }}>
          {loading ? 'Saving...' : 'Analyze & Save'}
        </button>
      </form>
    </div>
  );
};

export default InputForm;
