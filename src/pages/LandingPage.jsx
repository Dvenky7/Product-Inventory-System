import { Link } from 'react-router-dom';

const sampleProducts = [
  { id: 1, name: 'Wireless Mouse', price: 899, category: 'Electronics' },
  { id: 2, name: 'Office Chair', price: 5499, category: 'Furniture' },
  { id: 3, name: 'Bluetooth Speaker', price: 1499, category: 'Electronics' },
  { id: 4, name: 'Notebook Pack', price: 199, category: 'Stationery' },
  { id: 5, name: 'LED Monitor', price: 9499, category: 'Electronics' },
  { id: 6, name: 'Desk Lamp', price: 799, category: 'Accessories' },
];

const testimonials = [
  {
    id: 1,
    name: 'Arjun Enterprises',
    quote:
      'We track stock in real-time now. No more last-minute surprises before client deliveries!',
  },
  {
    id: 2,
    name: 'Maya Retail Store',
    quote:
      'The role-based access keeps our data safe while the team manages products every day.',
  },
  {
    id: 3,
    name: 'Kiran Distributors',
    quote: 'Simple, fast, and exactly what we needed for our growing inventory.',
  },
  {
    id: 4,
    name: 'Nova Tech Supplies',
    quote: 'Advanced filters save us hours every week.',
  },
];

const LandingPage = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#e2e8f0' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 32px', backgroundColor: '#ffffff', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: '#020617' }}>Product Inventory System</div>
        <nav>
          <Link to="/login" style={{ fontSize: 13, color: '#0f172a' }}>Login</Link>
        </nav>
      </header>

      <section style={{ padding: '40px 32px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>Manage Your Inventory Like a Pro</h1>
        <p style={{ fontSize: 15, maxWidth: 640, margin: '0 auto 24px', color: '#4b5563' }}>
          Simple, fast and secure product management system for small and medium businesses.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 32, flexWrap: 'wrap' }}>
          <Link
            to="/login"
            style={{
              padding: '10px 18px',
              backgroundColor: '#020617',
              color: '#ffffff',
              borderRadius: 4,
              fontSize: 13,
            }}
          >
            Login as Admin
          </Link>
          <Link
            to="/login"
            style={{
              padding: '10px 18px',
              border: '1px solid #020617',
              color: '#020617',
              borderRadius: 4,
              fontSize: 13,
            }}
          >
            Login as Manager
          </Link>
          <Link
            to="/dashboard"
            style={{
              padding: '10px 18px',
              color: '#0f172a',
              textDecoration: 'underline',
              fontSize: 13,
            }}
          >
            View Demo Dashboard
          </Link>
        </div>
      </section>

      <section style={{ padding: '24px 32px' }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, textAlign: 'center', marginBottom: 16 }}>
          Feature Highlights
        </h2>
        <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', maxWidth: 900, margin: '0 auto' }}>
          <FeatureCard
            title="Real-time stock tracking"
            text="Know exactly what is in stock, low, or out, in one glance."
          />
          <FeatureCard
            title="Role-based access control"
            text="Admins manage users & categories, managers handle products."
          />
          <FeatureCard
            title="Image upload"
            text="Upload product images to keep your catalog visual."
          />
          <FeatureCard
            title="Advanced filters"
            text="Filter by category, stock status, and price range."
          />
        </div>
      </section>

      <section style={{ padding: '24px 32px', backgroundColor: '#ffffff' }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, textAlign: 'center', marginBottom: 16 }}>
          Sample Product Showcase
        </h2>
        <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', maxWidth: 900, margin: '0 auto' }}>
          {sampleProducts.map((p) => (
            <div key={p.id} style={{ border: '1px solid #cbd5e1', borderRadius: 4, padding: 12, backgroundColor: '#f9fafb' }}>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>{p.category}</div>
              <div style={{ fontWeight: 700 }}>₹{p.price}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '24px 32px' }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, textAlign: 'center', marginBottom: 16 }}>
          What business owners say
        </h2>
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', maxWidth: 900, margin: '0 auto' }}>
          {testimonials.map((t) => (
            <div key={t.id} style={{ minWidth: 220, border: '1px solid #cbd5e1', borderRadius: 4, padding: 12, backgroundColor: '#ffffff' }}>
              <p style={{ fontSize: 13, marginBottom: 8 }}>&ldquo;{t.quote}&rdquo;</p>
              <div style={{ fontSize: 11, fontWeight: 600 }}>— {t.name}</div>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ marginTop: 'auto', padding: '10px 32px', backgroundColor: '#020617', color: '#e5e7eb', fontSize: 12, display: 'flex', justifyContent: 'space-between' }}>
        <span>Copyright © 2025 Product Inventory System</span>
        <div style={{ display: 'flex', gap: 12 }}>
          <button style={{ background: 'none', border: 'none', color: '#e5e7eb', padding: 0 }}>About</button>
          <button style={{ background: 'none', border: 'none', color: '#e5e7eb', padding: 0 }}>Contact</button>
          <button style={{ background: 'none', border: 'none', color: '#e5e7eb', padding: 0 }}>Privacy Policy</button>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ title, text }) => (
  <div style={{ border: '1px solid #cbd5e1', borderRadius: 4, padding: 12, backgroundColor: '#ffffff' }}>
    <h3 style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{title}</h3>
    <p style={{ fontSize: 12, color: '#6b7280' }}>{text}</p>
  </div>
);

export default LandingPage;
