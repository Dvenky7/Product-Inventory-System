import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import Layout from '../components/Layout/Layout';

const UsersPage = () => {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await axiosClient.get('/users');
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const toggleBlock = async (id, current) => {
    await axiosClient.patch(`/users/${id}/block`, { isBlocked: !current });
    loadUsers();
  };

  return (
    <Layout>
      <h1 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Users (Managers)</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, backgroundColor: '#ffffff', border: '1px solid #cbd5e1' }}>
        <thead>
          <tr style={{ backgroundColor: '#f1f5f9' }}>
            <th style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #e5e7eb' }}>Name</th>
            <th style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #e5e7eb' }}>Email</th>
            <th style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #e5e7eb' }}>Role</th>
            <th style={{ textAlign: 'center', padding: 8, borderBottom: '1px solid #e5e7eb' }}>Blocked</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb' }}>{u.name}</td>
              <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb' }}>{u.email}</td>
              <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb' }}>{u.role}</td>
              <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb', textAlign: 'center' }}>
                <button
                  onClick={() => toggleBlock(u.id, u.is_blocked)}
                  style={{
                    padding: '4px 8px',
                    borderRadius: 4,
                    border: '1px solid #cbd5e1',
                    backgroundColor: u.is_blocked ? '#fee2e2' : '#dcfce7',
                    fontSize: 11,
                  }}
                >
                  {u.is_blocked ? 'Unblock' : 'Block'}
                </button>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan={4} style={{ padding: 12, textAlign: 'center', fontSize: 12, color: '#6b7280' }}>
                No users.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Layout>
  );
};

export default UsersPage;
