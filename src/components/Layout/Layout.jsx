import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#e2e8f0' }}>
      <aside style={{ width: 220, backgroundColor: '#020617', color: '#e5e7eb' }}>
        <div style={{ padding: '12px 16px', borderBottom: '1px solid #0f172a', fontSize: 14, fontWeight: 600 }}>
          Inventory System
        </div>
        <nav style={{ fontSize: 13 }}>
          <NavItem to="/dashboard" label="Dashboard" current={location.pathname === '/dashboard'} />
          <NavItem to="/products" label="Products" current={location.pathname === '/products'} />
          {user.role === 'ADMIN' && (
            <>
              <NavItem to="/users" label="Users" current={location.pathname === '/users'} />
              <NavItem to="/categories" label="Categories" current={location.pathname === '/categories'} />
              <NavItem to="/audit" label="Audit Log" current={location.pathname === '/audit'} />
            </>
          )}
        </nav>
        <div style={{ padding: '10px 16px', borderTop: '1px solid #0f172a', fontSize: 11 }}>
          <div style={{ marginBottom: 6 }}>
            <div style={{ fontWeight: 600 }}>{user.name}</div>
            <div style={{ color: '#9ca3af' }}>{user.role}</div>
          </div>
          <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#e5e7eb', padding: 0, fontSize: 11 }}>
            Logout
          </button>
        </div>
      </aside>
      <main style={{ flex: 1, padding: 24 }}>{children}</main>
    </div>
  );
};

const NavItem = ({ to, label, current }) => (
  <Link
    to={to}
    style={{
      display: 'block',
      padding: '8px 16px',
      backgroundColor: current ? '#020617' : 'transparent',
      fontWeight: current ? 600 : 400,
    }}
  >
    {label}
  </Link>
);

export default Layout;
