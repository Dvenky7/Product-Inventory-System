import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e2e8f0' }}>
      <div style={{ width: 320, backgroundColor: '#ffffff', borderRadius: 4, padding: 20, boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
        <h1 style={{ fontSize: 18, fontWeight: 600, textAlign: 'center', marginBottom: 4 }}>Login</h1>
        <p style={{ fontSize: 11, color: '#6b7280', textAlign: 'center', marginBottom: 12 }}>
          Admin: admin@inventory.com / admin123<br />
          Manager: manager@inventory.com / manager123
        </p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div>
            <label style={{ fontSize: 11, display: 'block', marginBottom: 2 }}>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '6px 8px', borderRadius: 4, border: '1px solid #cbd5e1', fontSize: 12 }}
            />
          </div>
          <div>
            <label style={{ fontSize: 11, display: 'block', marginBottom: 2 }}>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '6px 8px', borderRadius: 4, border: '1px solid #cbd5e1', fontSize: 12 }}
            />
          </div>
          {error && <p style={{ fontSize: 11, color: '#dc2626' }}>{error}</p>}
          <button
            type="submit"
            style={{
              marginTop: 6,
              width: '100%',
              padding: '8px 0',
              backgroundColor: '#020617',
              color: '#ffffff',
              borderRadius: 4,
              border: 'none',
              fontSize: 13,
            }}
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
