import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import Layout from '../components/Layout/Layout';

const AuditLogPage = () => {
  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    const res = await axiosClient.get('/audit');
    setLogs(res.data);
  };

  useEffect(() => {
    loadLogs();
  }, []);

  return (
    <Layout>
      <h1 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Audit Log</h1>
      <div style={{ borderRadius: 4, border: '1px solid #cbd5e1', backgroundColor: '#ffffff' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ backgroundColor: '#f1f5f9' }}>
              <th style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #e5e7eb' }}>Time</th>
              <th style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #e5e7eb' }}>User</th>
              <th style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #e5e7eb' }}>Action</th>
              <th style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #e5e7eb' }}>Entity</th>
              <th style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #e5e7eb' }}>Details</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l.id}>
                <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb' }}>
                  {new Date(l.created_at).toLocaleString()}
                </td>
                <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb' }}>{l.user_name || '-'}</td>
                <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb' }}>{l.action_type}</td>
                <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb' }}>
                  {l.entity_type} {l.entity_id || ''}
                </td>
                <td style={{ padding: 8, borderBottom: '1px solid #e5e7eb', maxWidth: 260, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {l.details}
                </td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr>
                <td colSpan={5} style={{ padding: 12, textAlign: 'center', fontSize: 12, color: '#6b7280' }}>
                  No logs yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
};

export default AuditLogPage;
