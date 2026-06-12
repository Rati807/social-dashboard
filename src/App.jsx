import { useState } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const followersData = [
  { month: "Jan", followers: 1200 },
  { month: "Feb", followers: 1900 },
  { month: "Mar", followers: 2400 },
  { month: "Apr", followers: 2200 },
  { month: "May", followers: 3100 },
  { month: "Jun", followers: 3800 },
];

const engagementData = [
  { day: "Mon", likes: 120, comments: 45 },
  { day: "Tue", likes: 200, comments: 78 },
  { day: "Wed", likes: 150, comments: 56 },
  { day: "Thu", likes: 300, comments: 120 },
  { day: "Fri", likes: 250, comments: 89 },
  { day: "Sat", likes: 400, comments: 150 },
  { day: "Sun", likes: 350, comments: 130 },
];

const platformData = [
  { name: "Instagram", value: 45 },
  { name: "Twitter", value: 25 },
  { name: "LinkedIn", value: 20 },
  { name: "YouTube", value: 10 },
];

const COLORS = ["#a78bfa", "#f472b6", "#34d399", "#fb923c"];

function StatCard({ title, value, change, emoji }) {
  return (
    <div style={{
      background: '#1a1a28',
      border: '1px solid #2d2d4a',
      borderRadius: '12px',
      padding: '20px',
      flex: 1,
      minWidth: '150px'
    }}>
      <div style={{ fontSize: '28px', marginBottom: '8px' }}>{emoji}</div>
      <p style={{ color: '#888', fontSize: '13px', marginBottom: '4px' }}>{title}</p>
      <h2 style={{ color: 'white', fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>{value}</h2>
      <p style={{ color: change > 0 ? '#34d399' : '#f87171', fontSize: '12px' }}>
        {change > 0 ? '▲' : '▼'} {Math.abs(change)}% this month
      </p>
    </div>
  );
}

function App() {
  const [active, setActive] = useState("overview");

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif', display: 'flex' }}>
      
      {/* Sidebar */}
      <div style={{ width: '200px', background: '#12121a', borderRight: '1px solid #1e1e30', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h2 style={{ color: '#a78bfa', fontFamily: 'cursive', fontSize: '20px', marginBottom: '24px' }}>📊 SocialHub</h2>
        {['overview', 'analytics', 'posts', 'audience'].map(tab => (
          <button key={tab} onClick={() => setActive(tab)} style={{
            background: active === tab ? '#a78bfa' : 'transparent',
            color: active === tab ? '#000' : '#888',
            border: 'none',
            padding: '10px 14px',
            borderRadius: '8px',
            cursor: 'pointer',
            textAlign: 'left',
            fontWeight: active === tab ? 'bold' : 'normal',
            fontSize: '14px',
            textTransform: 'capitalize'
          }}>{tab}</button>
        ))}
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: 'bold', textTransform: 'capitalize' }}>{active}</h1>
          <div style={{ background: '#1a1a28', border: '1px solid #2d2d4a', borderRadius: '8px', padding: '8px 16px', fontSize: '13px', color: '#888' }}>
            👤 Rati Mehra
          </div>
        </div>

        {/* Stat Cards */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <StatCard title="Total Followers" value="38.2K" change={12} emoji="👥" />
          <StatCard title="Total Likes" value="124K" change={8} emoji="❤️" />
          <StatCard title="Comments" value="18.4K" change={-3} emoji="💬" />
          <StatCard title="Reach" value="250K" change={15} emoji="📈" />
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
          
          {/* Line Chart */}
          <div style={{ background: '#1a1a28', border: '1px solid #2d2d4a', borderRadius: '12px', padding: '20px' }}>
            <h3 style={{ marginBottom: '16px', fontSize: '15px', color: '#ccc' }}>Followers Growth</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={followersData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d2d4a" />
                <XAxis dataKey="month" stroke="#888" fontSize={12} />
                <YAxis stroke="#888" fontSize={12} />
                <Tooltip contentStyle={{ background: '#1a1a28', border: '1px solid #a78bfa', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="followers" stroke="#a78bfa" strokeWidth={2} dot={{ fill: '#a78bfa' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div style={{ background: '#1a1a28', border: '1px solid #2d2d4a', borderRadius: '12px', padding: '20px' }}>
            <h3 style={{ marginBottom: '16px', fontSize: '15px', color: '#ccc' }}>Platform Distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={platformData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name} ${value}%`}>
                  {platformData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a1a28', border: '1px solid #a78bfa', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div style={{ background: '#1a1a28', border: '1px solid #2d2d4a', borderRadius: '12px', padding: '20px' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '15px', color: '#ccc' }}>Weekly Engagement</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d2d4a" />
              <XAxis dataKey="day" stroke="#888" fontSize={12} />
              <YAxis stroke="#888" fontSize={12} />
              <Tooltip contentStyle={{ background: '#1a1a28', border: '1px solid #a78bfa', borderRadius: '8px' }} />
              <Bar dataKey="likes" fill="#a78bfa" radius={[4, 4, 0, 0]} />
              <Bar dataKey="comments" fill="#f472b6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default App;