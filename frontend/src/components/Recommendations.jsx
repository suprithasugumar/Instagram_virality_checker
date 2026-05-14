import React, { useState } from 'react';
import { Calendar, Clock, Lightbulb } from 'lucide-react';

const Recommendations = ({ posts }) => {
  const [postType, setPostType] = useState('All');

  // Filter posts based on selected type
  const targetPosts = postType === 'All' ? posts : posts.filter(p => p.PostType === postType);

  if (targetPosts.length === 0) {
    return <div className="glass-card" style={{ marginBottom: '32px' }}>No data available for this post type.</div>;
  }

  // 1. Analyze by Day
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayStats = days.map(day => {
    const p = targetPosts.filter(post => post.DayOfWeek === day);
    const avgScore = p.length > 0 ? p.reduce((acc, curr) => acc + curr.ViralityScore, 0) / p.length : 0;
    return { day, avgScore, count: p.length };
  });
  
  const bestDay = dayStats.reduce((prev, current) => (prev.avgScore > current.avgScore) ? prev : current);

  // 2. Analyze by Time Slot
  const timeSlots = {
    Morning: { range: [6, 12], avg: 0, sum: 0, count: 0 },
    Afternoon: { range: [12, 18], avg: 0, sum: 0, count: 0 },
    Evening: { range: [18, 22], avg: 0, sum: 0, count: 0 },
    Night: { range: [22, 6], avg: 0, sum: 0, count: 0 }
  };

  targetPosts.forEach(p => {
    const hr = p.UploadTime;
    let slot = '';
    if (hr >= 6 && hr < 12) slot = 'Morning';
    else if (hr >= 12 && hr < 18) slot = 'Afternoon';
    else if (hr >= 18 && hr < 22) slot = 'Evening';
    else slot = 'Night';

    timeSlots[slot].sum += p.ViralityScore;
    timeSlots[slot].count += 1;
  });

  let bestSlot = 'Evening';
  let bestSlotScore = 0;
  Object.keys(timeSlots).forEach(key => {
    if (timeSlots[key].count > 0) {
      timeSlots[key].avg = timeSlots[key].sum / timeSlots[key].count;
      if (timeSlots[key].avg > bestSlotScore) {
        bestSlotScore = timeSlots[key].avg;
        bestSlot = key;
      }
    }
  });

  // 3. Find EXACT Best Hour
  const hourStats = Array(24).fill(0).map(() => ({ sum: 0, count: 0, avg: 0 }));
  targetPosts.forEach(p => {
      const h = p.UploadTime;
      if (h >= 0 && h < 24) {
         hourStats[h].sum += p.ViralityScore;
         hourStats[h].count += 1;
      }
  });
  
  let bestHour = 0;
  let maxHourAvg = 0;
  hourStats.forEach((h, index) => {
     if (h.count > 0) {
        h.avg = h.sum / h.count;
        if (h.avg > maxHourAvg) {
            maxHourAvg = h.avg;
            bestHour = index;
        }
     }
  });

  let othersAvg = 0;
  let othersCount = 0;
  Object.keys(timeSlots).forEach(key => {
      if (key !== bestSlot && timeSlots[key].count > 0) {
          othersAvg += timeSlots[key].avg;
          othersCount++;
      }
  });
  othersAvg = othersCount > 0 ? othersAvg / othersCount : 0;
  
  let percentageBetter = 0;
  if (othersAvg > 0) {
      percentageBetter = ((bestSlotScore - othersAvg) / othersAvg) * 100;
  }

  const formatHour = (h) => {
      if (h === 0) return '12 AM';
      if (h === 12) return '12 PM';
      return h > 12 ? `${h - 12} PM` : `${h} AM`;
  };

  return (
    <div className="glass-card" style={{ marginBottom: '32px', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(0,0,0,0.5))', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#10b981', margin: 0 }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '8px', borderRadius: '50%' }}>
            <Lightbulb size={24} color="#6ee7b7" />
          </div>
          Smart Insights
        </h2>
        <select 
          value={postType} 
          onChange={e => setPostType(e.target.value)}
          style={{ background: 'rgba(0,0,0,0.6)', borderColor: 'rgba(16,185,129,0.3)', color: 'white', padding: '10px 16px' }}
        >
          <option value="All">All Types</option>
          <option value="Reel">Reels</option>
          <option value="Photo">Photos</option>
          <option value="Video">Videos</option>
          <option value="Carousel">Carousels</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        
        <div style={{ background: 'rgba(0,0,0,0.4)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="kpi-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a1a1aa' }}>
            <Calendar size={18} color="#a1a1aa" /> Best Day to Post
          </div>
          <div className="kpi-value" style={{ color: '#34d399', fontSize: '2rem', background: 'none', WebkitTextFillColor: '#34d399' }}>
            {bestDay.day}
          </div>
          <div style={{ fontSize: '0.9rem', color: '#71717a', marginTop: '4px' }}>
            Average Peak Score: {bestDay.avgScore.toFixed(0)}
          </div>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.4)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="kpi-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a1a1aa' }}>
            <Clock size={18} color="#a1a1aa" /> Optimal Time Window
          </div>
          <div className="kpi-value" style={{ color: '#34d399', fontSize: '2rem', background: 'none', WebkitTextFillColor: '#34d399' }}>
            {bestSlot} ({formatHour(bestHour)})
          </div>
          <div style={{ fontSize: '0.9rem', color: '#71717a', marginTop: '4px' }}>
            Deep analysis derived from your top performers
          </div>
        </div>

      </div>

      {percentageBetter > 0 && (
        <div style={{ marginTop: '24px', padding: '16px 20px', background: 'linear-gradient(90deg, rgba(52, 211, 153, 0.15), transparent)', borderRadius: '12px', borderLeft: '4px solid #34d399', color: '#d1fae5', fontSize: '0.95rem' }}>
          <strong>💡 Insight:</strong> {bestSlot} posts usually perform <strong style={{ color: '#fff' }}>{percentageBetter.toFixed(0)}% better</strong> than the average of other time slots for {postType === 'All' ? 'all' : postType} content!
        </div>
      )}
    </div>
  );
};

export default Recommendations;
