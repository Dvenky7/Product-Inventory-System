import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import Layout from '../components/Layout/Layout';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');

  const loadCategories = async () => {
    const res = await axiosClient.get('/categories');
    setCategories(res.data);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const addCategory = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await axiosClient.post('/categories', { name });
    setName('');
    loadCategories();
  };

  const deleteCategory = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    await axiosClient.delete(`/categories/${id}`);
    loadCategories();
  };

  return (
    <Layout>
      <h1 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Categories</h1>
      <form onSubmit={addCategory} style={{ display: 'flex', gap: 8, marginBottom: 12, fontSize: 12 }}>
        <input
          type="text"
          placeholder="New category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: '6px 8px', borderRadius: 4, border: '1px solid #cbd5e1' }}
        />
        <button
          type="submit"
          style={{
            padding: '6px 10px',
            borderRadius: 4,
            border: '1px solid #020617',
            backgroundColor: '#020617',
            color: '#ffffff',
          }}
        >
          Add
        </button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 12 }}>
        {categories.map((c) => (
          <li
            key={c.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '6px 8px',
              border: '1px solid #cbd5e1',
              borderRadius: 4,
              backgroundColor: '#ffffff',
              marginBottom: 6,
            }}
          >
            <span>{c.name}</span>
            <button
              onClick={() => deleteCategory(c.id)}
              style={{
                padding: '4px 8px',
                borderRadius: 4,
                border: '1px solid #f87171',
                backgroundColor: '#fee2e2',
                fontSize: 11,
              }}
            >
              Delete
            </button>
          </li>
        ))}
        {categories.length === 0 && <li style={{ fontSize: 12, color: '#6b7280' }}>No categories yet.</li>}
      </ul>
    </Layout>
  );
};

export default CategoriesPage;
