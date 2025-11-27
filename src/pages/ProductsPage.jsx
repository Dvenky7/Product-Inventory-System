import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import Layout from '../components/Layout/Layout';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    search: '',
    stockStatus: '',
  });
  const limit = 10;

  const loadProducts = async () => {
    const res = await axiosClient.get('/products', {
      params: {
        ...filters,
        page,
        limit,
      },
    });
    setProducts(res.data.products);
    setTotal(res.data.total);
  };

  useEffect(() => {
    loadProducts();
  }, [page, filters]);

  return (
    <Layout>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 600 }}>Products</h1>
          <p style={{ fontSize: 11, color: '#6b7280' }}>
            View products with basic search and pagination.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 8, fontSize: 12, flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search by name or SKU"
          value={filters.search}
          onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
          style={{ padding: '6px 8px', borderRadius: 4, border: '1px solid #cbd5e1', minWidth: 180 }}
        />
        <select
          value={filters.stockStatus}
          onChange={(e) => setFilters((f) => ({ ...f, stockStatus: e.target.value }))}
          style={{ padding: '6px 8px', borderRadius: 4, border: '1px solid #cbd5e1' }}
        >
          <option value="">All Stock</option>
          <option value="IN">In Stock (≥10)</option>
          <option value="LOW">Low Stock (&lt;10)</option>
          <option value="OUT">Out of Stock</option>
        </select>
        <button
          onClick={() => setFilters({ search: '', stockStatus: '' })}
          style={{ padding: '6px 10px', borderRadius: 4, border: '1px solid #cbd5e1', backgroundColor: '#ffffff' }}
        >
          Clear
        </button>
      </div>

      <div style={{ borderRadius: 4, border: '1px solid #cbd5e1', backgroundColor: '#ffffff' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ backgroundColor: '#f1f5f9' }}>
              <th style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #e5e7eb' }}>Name</th>
              <th style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #e5e7eb' }}>SKU</th>
              <th style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #e5e7eb' }}>Category</th>
              <th style={{ textAlign: 'right', padding: 8, borderBottom: '1px solid #e5e7eb' }}>Price</th>
              <th style={{ textAlign: 'right', padding: 8, borderBottom: '1px solid #e5e7eb' }}>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb' }}>{p.name}</td>
                <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb' }}>{p.sku}</td>
                <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb' }}>{p.category_name || '-'}</td>
                <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>₹{p.price}</td>
                <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb', textAlign: 'right' }}>{p.stock}</td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={5} style={{ padding: 12, textAlign: 'center', fontSize: 12, color: '#6b7280' }}>
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 12 }}>
        <span>
          Page {page} / {Math.ceil(total / limit) || 1}
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            style={{
              padding: '6px 10px',
              borderRadius: 4,
              border: '1px solid #cbd5e1',
              backgroundColor: page === 1 ? '#e5e7eb' : '#ffffff',
            }}
          >
            Prev
          </button>
          <button
            disabled={page * limit >= total}
            onClick={() => setPage((p) => p + 1)}
            style={{
              padding: '6px 10px',
              borderRadius: 4,
              border: '1px solid #cbd5e1',
              backgroundColor: page * limit >= total ? '#e5e7eb' : '#ffffff',
            }}
          >
            Next
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default ProductsPage;
