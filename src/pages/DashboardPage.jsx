import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout/Layout';

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await axiosClient.get('/products/stats/dashboard');
        setStats(res.data);
      } catch {
        setStats(null);
      }
    };
    loadStats();
  }, []);

  return (
    <Layout>
      <div style={{ marginBottom: 16 }}>
        <h1 style={{ fontSize: 20, fontWeight: 600 }}>
          Welcome, {user?.name} ({user?.role})
        </h1>
        <p style={{ fontSize: 11, color: '#6b7280' }}>
          Quick overview of your inventory health and categories.
        </p>
      </div>
      <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))' }}>
        <StatCard label="Total Products" value={stats?.totalProducts ?? '-'} />
        <StatCard label="Low Stock (< 10)" value={stats?.lowStock ?? '-'} />
        <StatCard label="Total Categories" value={stats?.totalCategories ?? '-'} />
        <StatCard label="Out of Stock" value={stats?.outOfStock ?? '-'} />
      </div>
    </Layout>
  );
};

const StatCard = ({ label, value }) => (
  <div style={{ border: '1px solid #cbd5e1', borderRadius: 4, padding: 12, backgroundColor: '#ffffff' }}>
    <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 4 }}>{label}</div>
    <div style={{ fontSize: 20, fontWeight: 600 }}>{value}</div>
  </div>
);

export default DashboardPage;
